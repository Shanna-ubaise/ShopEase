from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from django.contrib.auth.models import User
from django.contrib.auth.hashers import make_password
from .serializers import UserSerializer, CartItemSerializer, OrderItemSerializer
from .models import CartItem, OrderItem
from django.db.models import Sum
from rest_framework.permissions import IsAdminUser


# ----------------------------
# User Registration
# ----------------------------
@api_view(['POST'])
def register(request):
    username = request.data.get('username')
    email = request.data.get('email')
    password = request.data.get('password')

    if not username or not email or not password:
        return Response({'detail': 'All fields are required.'}, status=status.HTTP_400_BAD_REQUEST)

    if User.objects.filter(username=username).exists():
        return Response({'detail': 'Username already exists.'}, status=status.HTTP_400_BAD_REQUEST)

    if User.objects.filter(email=email).exists():
        return Response({'detail': 'Email already exists.'}, status=status.HTTP_400_BAD_REQUEST)

    user = User.objects.create(
        username=username,
        email=email,
        password=make_password(password)
    )
    return Response({'detail': 'User registered successfully.'}, status=status.HTTP_201_CREATED)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user_profile(request):
    user = request.user
    return Response({
        "username": user.username,
        "email": user.email,
        "is_superuser": user.is_superuser,  # ✅ Include this field
    })

# @api_view(['GET'])
# @permission_classes([IsAuthenticated])
# def get_user_profile(request):
#     user = request.user
#     serializer = UserSerializer(user)
#     return Response(serializer.data)

# ----------------------------
# Get Cart Items
# ----------------------------
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_cart_items(request):
    cart = CartItem.objects.filter(user=request.user)
    serializer = CartItemSerializer(cart, many=True)
    return Response(serializer.data)

# ----------------------------
# Add / Update Cart Item
# ----------------------------
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_to_cart(request):
    data = request.data

    # Validate required fields
    required_fields = ['product_id', 'name', 'price', 'size', 'quantity', 'image']
    for field in required_fields:
        if field not in data or data[field] is None:
            return Response({'detail': f'{field} is required.'}, status=status.HTTP_400_BAD_REQUEST)

    # Check if item already exists in cart
    existing = CartItem.objects.filter(
        user=request.user,
        product_id=data['product_id'],
        size=data['size']
    ).first()

    if existing:
        existing.quantity += data.get('quantity', 1)
        existing.save()
    else:
        CartItem.objects.create(
            user=request.user,
            product_id=data['product_id'],
            name=data['name'],
            price=data['price'],
            size=data['size'],
            quantity=data.get('quantity', 1),
            brand=data.get('brand', ''),
            image=data['image']
        )

    return Response({'detail': 'Item added to cart'}, status=status.HTTP_201_CREATED)
# In views.py, add this new view:
@api_view(['POST', 'PUT'])
@permission_classes([IsAuthenticated])
def update_cart(request):
    """Sync entire cart from frontend"""
    cart_data = request.data  # Expecting a list of cart items
    
    if not isinstance(cart_data, list):
        return Response({'detail': 'Expected a list of cart items'}, status=status.HTTP_400_BAD_REQUEST)
    
    # Clear existing cart
    CartItem.objects.filter(user=request.user).delete()
    
    # Add all items from frontend
    for item in cart_data:
        CartItem.objects.create(
            user=request.user,
            product_id=item.get('product_id'),
            name=item.get('name', ''),
            price=item.get('price', 0),
            size=item.get('size', ''),
            quantity=item.get('quantity', 1),
            brand=item.get('brand', ''),
            image=item.get('image', '')
        )
    
    return Response({'detail': 'Cart synced successfully'}, status=status.HTTP_200_OK)
# ----------------------------
# Clear Cart
# ----------------------------
@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def clear_cart(request):
    CartItem.objects.filter(user=request.user).delete()
    return Response({'detail': 'Cart cleared'}, status=status.HTTP_200_OK)

# ----------------------------
# Place Order
# ----------------------------
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def place_order(request):
    cart_items = CartItem.objects.filter(user=request.user)
    if not cart_items.exists():
        return Response({'detail': 'Cart is empty'}, status=status.HTTP_400_BAD_REQUEST)

    for item in cart_items:
        OrderItem.objects.create(
            user=request.user,
            product_id=item.product_id,
            name=item.name,
            brand=item.brand,
            price=item.price,
            size=item.size,
            quantity=item.quantity,
            image=item.image
        )
    cart_items.delete()
    return Response({'detail': 'Order placed successfully'}, status=status.HTTP_201_CREATED)

# ----------------------------
# Get Orders
# ----------------------------
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_orders(request):
    orders = OrderItem.objects.filter(user=request.user).order_by('-order_date')
    serializer = OrderItemSerializer(orders, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAdminUser])
def sales_summary(request):
    # Total sold per product
    data = (
        OrderItem.objects
        .values('product_id', 'name')
        .annotate(total_quantity=Sum('quantity'), total_sales=Sum('price'))
        .order_by('-total_quantity')
    )
    return Response(data)
