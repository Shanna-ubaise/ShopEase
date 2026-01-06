
// import { useDispatch, useSelector } from "react-redux";
// import type { RootState } from "../store/store";
// import {
//   removeFromCart,
//   increaseQuantity,
//   decreaseQuantity,
//   clearCart,
//   setCartItems,
// } from "../store/cartSlice";

// import { MDBBtn, MDBContainer } from "mdb-react-ui-kit";
// import { Link } from "react-router-dom";
// import { useEffect } from "react";

// function Cart() {
//   const dispatch = useDispatch();
//   const items = useSelector((state: RootState) => state.cart.items);
//   const accessToken = localStorage.getItem("access_token");

//   const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
//   const discount = items.reduce((sum, item) => {
//     const original = item.originalPrice ?? item.price;
//     return sum + (original - item.price) * item.quantity;
//   }, 0);
//   const totalOriginal = total + discount;

//   // Fetch cart from backend when user logs in
//   useEffect(() => {
//     const fetchCartFromBackend = async () => {
//       if (!accessToken) return;

//       try {
//         const res = await fetch("http://127.0.0.1:8000/cart/", {
//           headers: {
//             Authorization: `Bearer ${accessToken}`,
//           },
//         });
//         if (res.ok) {
//           const data = await res.json();
//           // Map backend cart to frontend Redux format
//           const mappedCart = data.map((item: any) => ({
//             id: item.product_id,
//             product_id: item.product_id,
//             name: item.name,
//             brand: item.brand || "",
//             price: parseFloat(item.price),
//             originalPrice: item.original_price ? parseFloat(item.original_price) : null,
//             size: item.size,
//             quantity: item.quantity,
//             image: item.image,
//           }));
//           dispatch(setCartItems(mappedCart));
//         }
//       } catch (error) {
//         console.error("Error fetching cart:", error);
//       }
//     };

//     fetchCartFromBackend();
//   }, [accessToken, dispatch]);

//   // Sync cart to backend whenever items change
//   useEffect(() => {
//     const syncCartToBackend = async () => {
//       if (!accessToken || items.length === 0) return;

//       try {
//         // Send complete cart data in the format backend expects
//         const cartData = items.map(item => ({
//           product_id: item.id,
//           name: item.name,
//           brand: item.brand || "",
//           price: item.price,
//           size: item.size,
//           quantity: item.quantity,
//           image: item.image,
//         }));

//         await fetch("http://127.0.0.1:8000/cart/update/", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${accessToken}`,
//           },
//           body: JSON.stringify(cartData),
//         });
//       } catch (error) {
//         console.error("Failed to sync cart to backend", error);
//       }
//     };

//     syncCartToBackend();
//   }, [items, accessToken]);

//   const handlePlaceOrder = async () => {
//     if (!accessToken) {
//       alert("⚠️ Please login first to place an order.");
//       window.location.href = "/login";
//       return;
//     }

//     try {
//       const res = await fetch("http://127.0.0.1:8000/order/place/", {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${accessToken}`,
//         },
//       });

//       if (res.ok) {
//         alert("✅ Order placed successfully!");
//         dispatch(clearCart());
//       } else {
//         const errorData = await res.json();
//         alert(`❌ Failed to place order: ${errorData.detail}`);
//       }
//     } catch (error) {
//       console.error("Order error:", error);
//       alert("❌ Failed to place order");
//     }
//   };

//   const handleClearCart = async () => {
//     if (!accessToken) {
//       dispatch(clearCart());
//       return;
//     }

//     try {
//       const res = await fetch("http://127.0.0.1:8000/cart/clear/", {
//         method: "DELETE",
//         headers: {
//           Authorization: `Bearer ${accessToken}`,
//         },
//       });

//       if (res.ok) {
//         dispatch(clearCart());
//       }
//     } catch (error) {
//       console.error("Error clearing cart:", error);
//     }
//   };

//   if (!items.length) {
//     return (
//       <MDBContainer className="py-5 text-center">
//         <h3>Your bag is empty</h3>
//         <Link to="/" className="btn btn-dark mt-3">
//           Continue Shopping
//         </Link>
//       </MDBContainer>
//     );
//   }

//   return (
//     <MDBContainer className="py-4 d-flex flex-column flex-lg-row justify-content-between">
//       <div className="w-100 w-lg-75">
//         <h4 className="mb-4">Shopping Bag ({items.length})</h4>
//         {items.map((item, index) => (
//           <div
//             key={`${item.id}-${item.size}-${index}`}
//             className="d-flex border p-3 mb-3 rounded"
//           >
//             <img
//               src={item.image}
//               alt={item.name}
//               className="rounded"
//               style={{ width: "100px", height: "120px", objectFit: "cover" }}
//             />
//             <div className="ms-3 flex-grow-1">
//               <div className="d-flex justify-content-between align-items-start">
//                 <div>
//                   <h6 className="mb-1">{item.brand}</h6>
//                   <p className="mb-1 text-muted" style={{ fontSize: "14px" }}>
//                     {item.name} (Size: {item.size})
//                   </p>
//                   <div className="d-flex align-items-center">
//                     <strong>₹{item.price}</strong>
//                     {item.originalPrice && (
//                       <small className="text-muted ms-2 text-decoration-line-through">
//                         ₹{item.originalPrice}
//                       </small>
//                     )}
//                   </div>
//                 </div>
//                 <MDBBtn
//                   color="link"
//                   className="p-0 text-danger"
//                   onClick={() =>
//                     dispatch(removeFromCart({ id: item.id, size: item.size }))
//                   }
//                 >
//                   Remove
//                 </MDBBtn>
//               </div>
//               <div className="mt-2 d-flex align-items-center">
//                 <MDBBtn
//                   size="sm"
//                   onClick={() =>
//                     dispatch(decreaseQuantity({ id: item.id, size: item.size }))
//                   }
//                 >
//                   -
//                 </MDBBtn>
//                 <span className="px-3">{item.quantity}</span>
//                 <MDBBtn
//                   size="sm"
//                   onClick={() =>
//                     dispatch(increaseQuantity({ id: item.id, size: item.size }))
//                   }
//                 >
//                   +
//                 </MDBBtn>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Sidebar */}
//       <div className="w-100 w-lg-25 ps-lg-4 mt-4 mt-lg-0">
//         <div className="border p-3 rounded bg-light">
//           <h5 className="mb-3">Price Details</h5>
//           <div className="d-flex justify-content-between mb-2">
//             <span>Total MRP</span>
//             <span>₹{totalOriginal}</span>
//           </div>
//           <div className="d-flex justify-content-between mb-2 text-success">
//             <span>Discount</span>
//             <span>-₹{discount}</span>
//           </div>
//           <div className="d-flex justify-content-between mb-2">
//             <span>Delivery</span>
//             <span>Free</span>
//           </div>
//           <hr />
//           <div className="d-flex justify-content-between fw-bold">
//             <span>Total Amount</span>
//             <span>₹{total}</span>
//           </div>

//           <MDBBtn color="danger" block className="mt-4" onClick={handlePlaceOrder}>
//             PLACE ORDER
//           </MDBBtn>

//           <MDBBtn color="dark" block className="mt-2" onClick={handleClearCart}>
//             Clear Cart
//           </MDBBtn>
//         </div>
//       </div>
//     </MDBContainer>
//   );
// }

// export default Cart;

import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  setCartItems,
} from "../store/cartSlice";

import { MDBBtn, MDBContainer } from "mdb-react-ui-kit";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);
  const accessToken = localStorage.getItem("access_token");

  // 🔔 Alert states
  const [alertMessage, setAlertMessage] = useState("");
  const [alertColor, setAlertColor] = useState<"success" | "warning" | "danger" | "">("");

  // 🔔 Helper to show alert
  const showAlert = (message: string, type: "success" | "warning" | "danger") => {
    setAlertMessage(message);
    setAlertColor(type);
    setTimeout(() => setAlertMessage(""), 3000);
  };

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = items.reduce((sum, item) => {
    const original = item.originalPrice ?? item.price;
    return sum + (original - item.price) * item.quantity;
  }, 0);
  const totalOriginal = total + discount;

  // Fetch cart from backend when user logs in
  useEffect(() => {
    const fetchCartFromBackend = async () => {
      if (!accessToken) return;

      try {
        const res = await fetch("http://127.0.0.1:8000/cart/", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          // Map backend cart to frontend Redux format
          const mappedCart = data.map((item: any) => ({
            id: item.product_id,
            product_id: item.product_id,
            name: item.name,
            brand: item.brand || "",
            price: parseFloat(item.price),
            originalPrice: item.original_price ? parseFloat(item.original_price) : null,
            size: item.size,
            quantity: item.quantity,
            image: item.image,
          }));
          dispatch(setCartItems(mappedCart));
        }
      } catch (error) {
        console.error("Error fetching cart:", error);
      }
    };

    fetchCartFromBackend();
  }, [accessToken, dispatch]);

  // Sync cart to backend whenever items change
  useEffect(() => {
    const syncCartToBackend = async () => {
      if (!accessToken || items.length === 0) return;

      try {
        const cartData = items.map((item) => ({
          product_id: item.id,
          name: item.name,
          brand: item.brand || "",
          price: item.price,
          size: item.size,
          quantity: item.quantity,
          image: item.image,
        }));

        await fetch("http://127.0.0.1:8000/cart/update/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify(cartData),
        });
      } catch (error) {
        console.error("Failed to sync cart to backend", error);
      }
    };

    syncCartToBackend();
  }, [items, accessToken]);

  const handlePlaceOrder = async () => {
    if (!accessToken) {
      showAlert("⚠️ Please login first to place an order.", "warning");
      setTimeout(() => (window.location.href = "/login"), 1500);
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/order/place/", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (res.ok) {
        showAlert("✅ Order placed successfully!", "success");
        dispatch(clearCart());
      } else {
        const errorData = await res.json();
        showAlert(`❌ Failed to place order: ${errorData.detail}`, "danger");
      }
    } catch (error) {
      console.error("Order error:", error);
      showAlert("❌ Failed to place order. Try again.", "danger");
    }
  };

  const handleClearCart = async () => {
    if (!accessToken) {
      dispatch(clearCart());
      showAlert("🧹 Cart cleared successfully!", "success");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/cart/clear/", {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (res.ok) {
        dispatch(clearCart());
        showAlert("🧹 Cart cleared successfully!", "success");
      }
    } catch (error) {
      console.error("Error clearing cart:", error);
      showAlert("❌ Failed to clear cart.", "danger");
    }
  };

  if (!items.length) {
    return (
      <MDBContainer className="py-5 text-center">
        {alertMessage && (
          <div
            className={`alert alert-${alertColor} text-center fade show fw-bold`}
            role="alert"
          >
            {alertMessage}
          </div>
        )}
        <h3>Your bag is empty</h3>
        <Link to="/" className="btn btn-dark mt-3">
          Continue Shopping
        </Link>
      </MDBContainer>
    );
  }

  return (
    <MDBContainer className="py-4 d-flex flex-column flex-lg-row justify-content-between">
      <div className="w-100 w-lg-75">
        {/* 🟢 Show alert at the top */}
        {alertMessage && (
          <div
            className={`alert alert-${alertColor} text-center fade show fw-bold`}
            role="alert"
          >
            {alertMessage}
          </div>
        )}

        <h4 className="mb-4">Shopping Bag ({items.length})</h4>
        {items.map((item, index) => (
          <div
            key={`${item.id}-${item.size}-${index}`}
            className="d-flex border p-3 mb-3 rounded"
          >
            <img
              src={item.image}
              alt={item.name}
              className="rounded"
              style={{ width: "100px", height: "120px", objectFit: "cover" }}
            />
            <div className="ms-3 flex-grow-1">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h6 className="mb-1">{item.brand}</h6>
                  <p className="mb-1 text-muted" style={{ fontSize: "14px" }}>
                    {item.name} (Size: {item.size})
                  </p>
                  <div className="d-flex align-items-center">
                    <strong>₹{item.price}</strong>
                    {item.originalPrice && (
                      <small className="text-muted ms-2 text-decoration-line-through">
                        ₹{item.originalPrice}
                      </small>
                    )}
                  </div>
                </div>
                <MDBBtn
                  color="link"
                  className="p-0 text-danger"
                  onClick={() =>
                    dispatch(removeFromCart({ id: item.id, size: item.size }))
                  }
                >
                  Remove
                </MDBBtn>
              </div>
              <div className="mt-2 d-flex align-items-center">
                <MDBBtn
                  size="sm"
                  onClick={() =>
                    dispatch(decreaseQuantity({ id: item.id, size: item.size }))
                  }
                >
                  -
                </MDBBtn>
                <span className="px-3">{item.quantity}</span>
                <MDBBtn
                  size="sm"
                  onClick={() =>
                    dispatch(increaseQuantity({ id: item.id, size: item.size }))
                  }
                >
                  +
                </MDBBtn>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Sidebar */}
      <div className="w-100 w-lg-25 ps-lg-4 mt-4 mt-lg-0">
        <div className="border p-3 rounded bg-light">
          <h5 className="mb-3">Price Details</h5>
          <div className="d-flex justify-content-between mb-2">
            <span>Total MRP</span>
            <span>₹{totalOriginal}</span>
          </div>
          <div className="d-flex justify-content-between mb-2 text-success">
            <span>Discount</span>
            <span>-₹{discount}</span>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <span>Delivery</span>
            <span>Free</span>
          </div>
          <hr />
          <div className="d-flex justify-content-between fw-bold">
            <span>Total Amount</span>
            <span>₹{total}</span>
          </div>

          <MDBBtn color="danger" block className="mt-4" onClick={handlePlaceOrder}>
            PLACE ORDER
          </MDBBtn>

          <MDBBtn color="dark" block className="mt-2" onClick={handleClearCart}>
            Clear Cart
          </MDBBtn>
        </div>
      </div>
    </MDBContainer>
  );
}

export default Cart;
