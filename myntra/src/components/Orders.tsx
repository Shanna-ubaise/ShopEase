// import { useState, useEffect } from "react";
// import { MDBContainer, MDBCard, MDBCardBody, MDBBtn } from "mdb-react-ui-kit";
// import { Link, useNavigate } from "react-router-dom";

// interface OrderItem {
//   id: number;
//   product_id: number;
//   name: string;
//   brand: string;
//   price: string;
//   size: string;
//   quantity: number;
//   image: string;
//   order_date: string;
// }

// function Orders() {
//   const [orders, setOrders] = useState<OrderItem[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const accessToken = localStorage.getItem("access_token");

//   useEffect(() => {
//     if (!accessToken) {
//       navigate("/login");
//       return;
//     }

//     fetchOrders();
//   }, [accessToken, navigate]);

//   const fetchOrders = async () => {
//     try {
//       const res = await fetch("http://127.0.0.1:8000/orders/", {
//         headers: {
//           Authorization: `Bearer ${accessToken}`,
//         },
//       });

//       if (res.ok) {
//         const data = await res.json();
//         setOrders(data);
//       } else if (res.status === 401) {
//         setError("Session expired. Please login again.");
//         setTimeout(() => navigate("/login"), 2000);
//       } else {
//         setError("Failed to load orders");
//       }
//     } catch (err) {
//       console.error("Error fetching orders:", err);
//       setError("Network error. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-IN", {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   const groupOrdersByDate = () => {
//     const grouped: { [key: string]: OrderItem[] } = {};
    
//     orders.forEach((order) => {
//       const dateKey = new Date(order.order_date).toLocaleDateString("en-IN");
//       if (!grouped[dateKey]) {
//         grouped[dateKey] = [];
//       }
//       grouped[dateKey].push(order);
//     });

//     return grouped;
//   };

//   const calculateTotal = (orderItems: OrderItem[]) => {
//     return orderItems.reduce(
//       (sum, item) => sum + parseFloat(item.price) * item.quantity,
//       0
//     );
//   };

//   if (loading) {
//     return (
//       <MDBContainer className="py-5 text-center">
//         <div className="spinner-border text-primary" role="status">
//           <span className="visually-hidden">Loading...</span>
//         </div>
//         <p className="mt-3">Loading your orders...</p>
//       </MDBContainer>
//     );
//   }

//   if (error) {
//     return (
//       <MDBContainer className="py-5 text-center">
//         <div className="alert alert-danger">{error}</div>
//         <MDBBtn color="primary" onClick={fetchOrders}>
//           Retry
//         </MDBBtn>
//       </MDBContainer>
//     );
//   }

//   if (orders.length === 0) {
//     return (
//       <MDBContainer className="py-5 text-center">
//         <div style={{ fontSize: "80px", color: "#ddd" }}>📦</div>
//         <h3 className="mb-3">No Orders Yet</h3>
//         <p className="text-muted mb-4">
//           You haven't placed any orders yet. Start shopping now!
//         </p>
//         <Link to="/" className="btn btn-dark btn-lg">
//           Start Shopping
//         </Link>
//       </MDBContainer>
//     );
//   }

//   const groupedOrders = groupOrdersByDate();

//   return (
//     <MDBContainer className="py-4">
//       <div className="d-flex justify-content-between align-items-center mb-4">
//         <h3 className="fw-bold">My Orders ({orders.length})</h3>
//         <Link to="/" className="text-decoration-none">
//           ← Continue Shopping
//         </Link>
//       </div>

//       {Object.entries(groupedOrders).map(([date, orderItems]) => (
//         <MDBCard className="mb-4 shadow-sm" key={date}>
//           <MDBCardBody>
//             <div className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
//               <div>
//                 <h5 className="mb-1">Order Date: {date}</h5>
//                 <small className="text-muted">
//                   {formatDate(orderItems[0].order_date)}
//                 </small>
//               </div>
//               <div className="text-end">
//                 <div className="text-muted small">Total Amount</div>
//                 <h5 className="mb-0 text-success">
//                   ₹{calculateTotal(orderItems).toFixed(2)}
//                 </h5>
//               </div>
//             </div>

//             {orderItems.map((item, index) => (
//               <div
//                 key={`${item.id}-${index}`}
//                 className="d-flex border rounded p-3 mb-3 bg-light"
//               >
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className="rounded"
//                   style={{
//                     width: "100px",
//                     height: "120px",
//                     objectFit: "cover",
//                   }}
//                 />
//                 <div className="ms-3 flex-grow-1">
//                   <div className="d-flex justify-content-between">
//                     <div>
//                       <h6 className="fw-bold mb-1">{item.brand}</h6>
//                       <p className="mb-2 text-muted">{item.name}</p>
//                       <div className="mb-2">
//                         <span className="badge bg-secondary me-2">
//                           Size: {item.size}
//                         </span>
//                         <span className="badge bg-info">
//                           Qty: {item.quantity}
//                         </span>
//                       </div>
//                       <div className="fw-bold text-dark">
//                         ₹{parseFloat(item.price).toFixed(2)}
//                         {item.quantity > 1 && (
//                           <small className="text-muted ms-2">
//                             (₹{(parseFloat(item.price) * item.quantity).toFixed(2)} total)
//                           </small>
//                         )}
//                       </div>
//                     </div>
//                     <div className="text-end">
//                       <span className="badge bg-success mb-2"></span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}

//             <div className="d-flex justify-content-end gap-2 mt-3">
//               <MDBBtn color="dark" outline size="sm">
//                 View Invoice
//               </MDBBtn>
//               <MDBBtn color="primary" size="sm">
//                 Buy Again
//               </MDBBtn>
//             </div>
//           </MDBCardBody>
//         </MDBCard>
//       ))}
//     </MDBContainer>
//   );
// }

// export default Orders;

import { useState, useEffect } from "react";
import { MDBContainer, MDBCard, MDBCardBody, MDBBtn } from "mdb-react-ui-kit";
import { Link, useNavigate } from "react-router-dom";

interface OrderItem {
  id: number;
  product_id: number;
  name: string;
  brand: string;
  price: string;
  size: string;
  quantity: number;
  image: string;
  order_date: string;
}

function Orders() {
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const accessToken = localStorage.getItem("access_token");

  useEffect(() => {
    if (!accessToken) {
      navigate("/login");
      return;
    }

    fetchOrders();
  }, [accessToken, navigate]);

  const fetchOrders = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/orders/", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      } else if (res.status === 401) {
        setError("Session expired. Please login again.");
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setError("Failed to load orders");
      }
    } catch (err) {
      console.error("Error fetching orders:", err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const groupOrdersByDate = () => {
    const grouped: { [key: string]: OrderItem[] } = {};
    
    orders.forEach((order) => {
      const dateKey = new Date(order.order_date).toLocaleDateString("en-IN");
      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }
      grouped[dateKey].push(order);
    });

    return grouped;
  };

  const calculateTotal = (orderItems: OrderItem[]) => {
    return orderItems.reduce(
      (sum, item) => sum + parseFloat(item.price) * item.quantity,
      0
    );
  };

  if (loading) {
    return (
      <MDBContainer className="py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading your orders...</p>
      </MDBContainer>
    );
  }

  if (error) {
    return (
      <MDBContainer className="py-5 text-center">
        <div className="alert alert-danger">{error}</div>
        <MDBBtn color="primary" onClick={fetchOrders}>
          Retry
        </MDBBtn>
      </MDBContainer>
    );
  }

  if (orders.length === 0) {
    return (
      <MDBContainer className="py-5 text-center">
        <div style={{ fontSize: "80px", color: "#ddd" }}>📦</div>
        <h3 className="mb-3">No Orders Yet</h3>
        <p className="text-muted mb-4">
          You haven't placed any orders yet. Start shopping now!
        </p>
        <Link to="/" className="btn btn-dark btn-lg">
          Start Shopping
        </Link>
      </MDBContainer>
    );
  }

  const groupedOrders = groupOrdersByDate();

  return (
    <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      <MDBContainer className="py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold mb-1" style={{ color: "#2d3748" }}>
              My Orders
            </h2>
            <p className="text-muted mb-0">
              {orders.length} {orders.length === 1 ? "order" : "orders"} placed
            </p>
          </div>
          <Link
            to="/"
            className="btn btn-outline-dark rounded-pill"
            style={{ paddingLeft: "20px", paddingRight: "20px" }}
          >
            <i className="fas fa-arrow-left me-2"></i>
            Continue Shopping
          </Link>
        </div>

        {Object.entries(groupedOrders).map(([date, orderItems]) => (
          <MDBCard className="mb-4 border-0 shadow-sm" key={date}>
            <MDBCardBody className="p-4">
              <div
                className="d-flex justify-content-between align-items-center mb-4 pb-3"
                style={{ borderBottom: "2px solid #e2e8f0" }}
              >
                <div>
                  <div className="d-flex align-items-center mb-2">
                    <i
                      className="fas fa-calendar-alt me-2"
                      style={{ color: "#718096" }}
                    ></i>
                    <h5 className="mb-0 fw-bold" style={{ color: "#2d3748" }}>
                      {date}
                    </h5>
                  </div>
                  <small className="text-muted">
                    <i className="far fa-clock me-1"></i>
                    {formatDate(orderItems[0].order_date)}
                  </small>
                </div>
                <div className="text-end">
                  <div className="text-muted small mb-1">Order Total</div>
                  <h4
                    className="mb-0 fw-bold"
                    style={{ color: "#10b981", fontSize: "28px" }}
                  >
                    ₹{calculateTotal(orderItems).toLocaleString("en-IN")}
                  </h4>
                </div>
              </div>

              {orderItems.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="position-relative"
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    padding: "20px",
                    marginBottom: "16px",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow =
                      "0 4px 12px rgba(0,0,0,0.08)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div className="d-flex">
                    <div
                      style={{
                        width: "120px",
                        height: "150px",
                        flexShrink: 0,
                        borderRadius: "8px",
                        overflow: "hidden",
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    <div className="ms-4 flex-grow-1">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <div>
                          <h5 className="fw-bold mb-1" style={{ color: "#1a202c" }}>
                            {item.brand}
                          </h5>
                          <p className="text-muted mb-3">{item.name}</p>
                        </div>
                        <span
                          className="badge rounded-pill"
                          style={{
                            backgroundColor: "#d4edda",
                            color: "#155724",
                            padding: "8px 16px",
                            fontSize: "13px",
                            fontWeight: "600",
                          }}
                        >
                          <i className="fas fa-check-circle me-1"></i>
                          Ordered
                        </span>
                      </div>
                      <div className="d-flex gap-2 mb-3">
                        <span
                          className="badge"
                          style={{
                            backgroundColor: "#f7fafc",
                            color: "#2d3748",
                            border: "1px solid #e2e8f0",
                            padding: "6px 12px",
                            fontSize: "13px",
                            fontWeight: "500",
                          }}
                        >
                          <i className="fas fa-ruler-combined me-1"></i>
                          Size: {item.size}
                        </span>
                        <span
                          className="badge"
                          style={{
                            backgroundColor: "#f7fafc",
                            color: "#2d3748",
                            border: "1px solid #e2e8f0",
                            padding: "6px 12px",
                            fontSize: "13px",
                            fontWeight: "500",
                          }}
                        >
                          <i className="fas fa-box me-1"></i>
                          Qty: {item.quantity}
                        </span>
                      </div>
                      <div className="d-flex justify-content-between align-items-end">
                        <div>
                          <div className="text-muted small mb-1">Price</div>
                          <h5 className="fw-bold mb-0" style={{ color: "#2d3748" }}>
                            ₹{parseFloat(item.price).toLocaleString("en-IN")}
                            {item.quantity > 1 && (
                              <span
                                className="ms-2"
                                style={{
                                  fontSize: "14px",
                                  color: "#718096",
                                  fontWeight: "normal",
                                }}
                              >
                                × {item.quantity} = ₹
                                {(parseFloat(item.price) * item.quantity).toLocaleString(
                                  "en-IN"
                                )}
                              </span>
                            )}
                          </h5>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div
                className="d-flex justify-content-between align-items-center mt-4 pt-3"
                style={{ borderTop: "1px solid #e2e8f0" }}
              >
                <div className="text-muted">
                  <i className="fas fa-info-circle me-2"></i>
                  Need help with this order?
                </div>
                <div className="d-flex gap-2">
                  <MDBBtn
                    color="light"
                    className="rounded-pill"
                    style={{
                      border: "1px solid #cbd5e0",
                      color: "#2d3748",
                      fontWeight: "500",
                    }}
                  >
                    <i className="fas fa-file-invoice me-2"></i>
                    View Invoice
                  </MDBBtn>
                  <MDBBtn
                    color="dark"
                    className="rounded-pill"
                    style={{ fontWeight: "500" }}
                  >
                    <i className="fas fa-redo me-2"></i>
                    Buy Again
                  </MDBBtn>
                </div>
              </div>
            </MDBCardBody>
          </MDBCard>
        ))}
      </MDBContainer>
    </div>
  );
}

export default Orders;