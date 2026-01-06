# from django.urls import path
# from .views import register, get_user_profile, get_cart_items, add_to_cart, clear_cart, place_order, get_orders, update_cart
# from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

# # In urls.py, add:
# urlpatterns = [
#     path('register/', register, name='register'),
#     path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
#     path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
#     path('user/', get_user_profile, name='user_profile'),
#     path('cart/', get_cart_items),
#     path('cart/add/', add_to_cart),
#     path('cart/update/', update_cart),  # ← ADD THIS
#     path('cart/clear/', clear_cart),
#     path('order/place/', place_order),
#     path('orders/', get_orders),
   
# ]
from django.urls import path
from .views import (
    register, get_user_profile, get_cart_items, add_to_cart, 
    update_cart, clear_cart, place_order, get_orders, sales_summary
)
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('register/', register, name='register'),
    path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('user/', get_user_profile, name='user_profile'),
    path('cart/', get_cart_items),
    path('cart/add/', add_to_cart),
    path('cart/update/', update_cart),
    path('cart/clear/', clear_cart),
    path('order/place/', place_order),
    path('orders/', get_orders),
    path('api/sales-summary/', sales_summary, name='sales_summary'),
    ]
