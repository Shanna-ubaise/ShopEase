
// import  { useState } from 'react';
// import { useParams, Link } from 'react-router-dom'; 
// import { useDispatch } from 'react-redux';
// import {
//   MDBContainer,
//   MDBRow,
//   MDBCol,
//   MDBBtn,
//   MDBBadge
// } from 'mdb-react-ui-kit';
// import { addToCart } from '../store/cartSlice';
// import rawProducts from '../data/products.json';
// import type { Product } from '../types';

// const products = rawProducts as Product[];

// function ProductDetail() {
//   const { productId } = useParams<{ productId: string }>(); // ✅ Fixed type
//   const dispatch = useDispatch();

//   const product = products.find((p) => p.id.toString() === productId);
//   const [selectedSize, setSelectedSize] = useState<number | null>(null);

//   if (!product) {
//     return <h3 className="text-center mt-5">Product not found</h3>;
//   }

//   const handleAddToCart = () => {
//     if (!selectedSize) {
//       alert('Please select a size before adding to cart!');
//       return;
//     }
//     dispatch(addToCart({ ...product, size: selectedSize }));


//   };

//   return (
//     <MDBContainer className="py-5">
//       <MDBRow>
//         {/* Left: Images */}
//         <MDBCol md="6">
//           <div className="d-flex flex-column align-items-center">
//             <img
//               src={product.image}
//               alt={product.name}
//               style={{
//                 width: '100%',
//                 height: '500px',
//                 objectFit: 'contain',
//                 borderRadius: '8px'
//               }}
//             />
//             <div className="d-flex gap-2 mt-3">
//               {[product.image, product.image, product.image].map((img, i) => (
//                 <img
//                   key={i}
//                   src={img}
//                   alt={`Thumbnail ${i}`}
//                   style={{
//                     width: '80px',
//                     height: '80px',
//                     objectFit: 'contain',
//                     border: '1px solid #ddd',
//                     borderRadius: '6px',
//                     cursor: 'pointer'
//                   }}
//                 />
//               ))}
//             </div>
//           </div>
//         </MDBCol>

//         {/* Right: Product Info */}
//         <MDBCol md="6">
//           <h2 className="fw-bold">{product.brand}</h2>
//           <p className="fs-5 text-muted">{product.name}</p>

//           {/* Rating */}
//           <div className="d-flex align-items-center mb-3">
//             <MDBBadge color="success" className="me-2 p-2">
//               ★ {product.rating}
//             </MDBBadge>
//             <span className="text-muted">({product.reviews} Ratings)</span>
//           </div>

//           {/* Price */}
//           <div className="mb-3">
//             <span className="fw-bold fs-3">₹{product.price}</span>{' '}
//             <span className="text-muted text-decoration-line-through fs-5">
//               ₹{product.originalPrice}
//             </span>{' '}
//             <span className="text-danger fw-bold fs-5">
//               {product.discount}
//             </span>
//             <div className="text-success mt-1">inclusive of all taxes</div>
//           </div>

//           {/* Size selection */}
//           <div className="mt-4">
//             <h6 className="fw-bold">SELECT SIZE</h6>
//             <div className="d-flex flex-wrap gap-2 mt-2">
//               {[6, 7, 8, 9, 10, 11].map((size) => (
//                 <button
//                   key={size}
//                   onClick={() => setSelectedSize(size)}
//                   className={`btn btn-outline-dark rounded-circle ${
//                     selectedSize === size ? 'bg-dark text-white' : ''
//                   }`}
//                   style={{ width: '45px', height: '45px' }}
//                 >
//                   {size}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Buttons */}
//           <div className="mt-5 d-flex gap-3">
//             <MDBBtn
//               color="danger"
//               size="lg"
//               style={{ width: '220px', fontWeight: 'bold' }}
//               onClick={handleAddToCart}
//             >
//               🛍️ ADD TO BAG
//             </MDBBtn>

//             <MDBBtn
//               outline
//               color="dark"
//               size="lg"
//               style={{ width: '160px', fontWeight: 'bold' }}
//             >
//               ♡ WISHLIST
//             </MDBBtn>
//           </div>

//           {/* Back link */}
//           <div className="mt-4">
//             <Link
//               to={`/products/${product.category}`}
//               className="text-decoration-none"
//             >
//               ← Back to {product.category}
//             </Link>
//           </div>
//         </MDBCol>
//       </MDBRow>
//     </MDBContainer>
//   );
// }

// export default ProductDetail;
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom'; 
import { useDispatch } from 'react-redux';
import {
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBBtn,
  MDBBadge
} from 'mdb-react-ui-kit';
import { addToCart } from '../store/cartSlice';
import rawProducts from '../data/products.json';
import type { Product } from '../types';

const products = rawProducts as Product[];

function ProductDetail() {
  const { productId } = useParams<{ productId: string }>();
  const dispatch = useDispatch();

  const product = products.find((p) => p.id.toString() === productId);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);

  // ✅ Get access token from localStorage
  const accessToken = localStorage.getItem("access_token");

  if (!product) {
    return <h3 className="text-center mt-5">Product not found</h3>;
  }

  const handleAddToCart = async () => {
    if (!selectedSize) {
      alert("Please select a size before adding to cart!");
      return;
    }

    const newItem = { ...product, size: selectedSize, quantity: 1 };
    dispatch(addToCart(newItem));

    // 🔹 Save to backend if user is logged in
    if (!accessToken) return;

    try {
      const res = await fetch("http://127.0.0.1:8000/cart/add/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          product_id: product.id,
          name: product.name,
          brand: product.brand || "",
          price: product.price,
          size: selectedSize,
          quantity: 1,
          image: product.image,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        console.error("Failed to save cart item in backend:", errorData);
      } else {
        console.log("✅ Cart item saved to backend");
      }
    } catch (err) {
      console.error("Error saving cart item:", err);
    }
  };

  return (
    <MDBContainer className="py-5">
      <MDBRow>
        {/* Left: Images */}
        <MDBCol md="6">
          <div className="d-flex flex-column align-items-center">
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: '100%',
                height: '500px',
                objectFit: 'contain',
                borderRadius: '8px'
              }}
            />
            <div className="d-flex gap-2 mt-3">
              {[product.image, product.image, product.image].map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`Thumbnail ${i}`}
                  style={{
                    width: '80px',
                    height: '80px',
                    objectFit: 'contain',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                />
              ))}
            </div>
          </div>
        </MDBCol>

        {/* Right: Product Info */}
        <MDBCol md="6">
          <h2 className="fw-bold">{product.brand}</h2>
          <p className="fs-5 text-muted">{product.name}</p>

          {/* Rating */}
          <div className="d-flex align-items-center mb-3">
            <MDBBadge color="success" className="me-2 p-2">
              ★ {product.rating}
            </MDBBadge>
            <span className="text-muted">({product.reviews} Ratings)</span>
          </div>

          {/* Price */}
          <div className="mb-3">
            <span className="fw-bold fs-3">₹{product.price}</span>{' '}
            <span className="text-muted text-decoration-line-through fs-5">
              ₹{product.originalPrice}
            </span>{' '}
            <span className="text-danger fw-bold fs-5">{product.discount}</span>
            <div className="text-success mt-1">inclusive of all taxes</div>
          </div>

          {/* Size selection */}
          <div className="mt-4">
            <h6 className="fw-bold">SELECT SIZE</h6>
            <div className="d-flex flex-wrap gap-2 mt-2">
              {[6, 7, 8, 9, 10, 11].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`btn btn-outline-dark rounded-circle ${
                    selectedSize === size ? 'bg-dark text-white' : ''
                  }`}
                  style={{ width: '45px', height: '45px' }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-5 d-flex gap-3">
            <MDBBtn
              color="danger"
              size="lg"
              style={{ width: '220px', fontWeight: 'bold' }}
              onClick={handleAddToCart}
            >
              🛍️ ADD TO BAG
            </MDBBtn>

            <MDBBtn
              outline
              color="dark"
              size="lg"
              style={{ width: '160px', fontWeight: 'bold' }}
            >
              ♡ WISHLIST
            </MDBBtn>
          </div>

          {/* Back link */}
          <div className="mt-4">
            <Link
              to={`/products/${product.category}`}
              className="text-decoration-none"
            >
              ← Back to {product.category}
            </Link>
          </div>
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
}

export default ProductDetail;