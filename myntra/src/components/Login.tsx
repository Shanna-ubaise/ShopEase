
// import React, { useState } from "react";
// import { MDBBtn, MDBContainer, MDBCard, MDBCardBody } from "mdb-react-ui-kit";
// import { useNavigate } from "react-router-dom";

// interface FormData {
//   username: string;
//   email?: string;
//   password: string;
// }

// const Login: React.FC = () => {
//   const [isLogin, setIsLogin] = useState(true);
//   const [formData, setFormData] = useState<FormData>({
//     username: "",
//     email: "",
//     password: "",
//   });
//   const [alertMessage, setAlertMessage] = useState("");
//   const [alertColor, setAlertColor] = useState<"success" | "warning" | "danger" | "">("");
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();

//   const showAlert = (message: string, type: "success" | "warning" | "danger") => {
//     setAlertMessage(message);
//     setAlertColor(type);
//     setTimeout(() => setAlertMessage(""), 3000);
//   };

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   // 🔵 Submit Form
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       if (isLogin) {
//         // LOGIN
//         const response = await fetch("http://127.0.0.1:8000/login/", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             username: formData.username,
//             password: formData.password,
//           }),
//         });

//         const data = await response.json();

//         if (response.ok) {
//           localStorage.setItem("access_token", data.access);
//           localStorage.setItem("refresh_token", data.refresh);

//           // Get user info
//           const userResponse = await fetch("http://127.0.0.1:8000/user/", {
//             headers: { Authorization: `Bearer ${data.access}` },
//           });
//           const userData = await userResponse.json();

//           const loggedInUser = {
//             username: userData.username,
//             email: userData.email,
//           };
//           localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

//           // 🟢 Fetch saved cart
//           const cartResponse = await fetch("http://127.0.0.1:8000/cart/", {
//             headers: {
//               Authorization: `Bearer ${data.access}`,
//               "Content-Type": "application/json",
//             },
//           });
//           if (cartResponse.ok) {
//             const savedCart = await cartResponse.json();
//             localStorage.setItem("userCart", JSON.stringify(savedCart));
//             window.dispatchEvent(new Event("storage"));
//           }

//           showAlert("Login successful!", "success");
//           setTimeout(() => navigate("/"), 1500);
//         } else {
//           showAlert(data.detail || "Invalid username or password", "danger");
//         }
//       } else {
//         // REGISTER
//         if (!formData.username || !formData.email || !formData.password) {
//           showAlert("Please fill in all fields", "warning");
//           setIsLoading(false);
//           return;
//         }

//         const response = await fetch("http://127.0.0.1:8000/register/", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(formData),
//         });
//         const data = await response.json();

//         if (response.ok) {
//           showAlert("Registration successful! Please login.", "success");
//           setTimeout(() => {
//             setIsLogin(true);
//             setFormData({ username: "", email: "", password: "" });
//           }, 1500);
//         } else {
//           showAlert(data.detail || "Registration failed.", "warning");
//         }
//       }
//     } catch (error) {
//       console.error("Error:", error);
//       showAlert("Network error. Please try again.", "danger");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const toggleMode = () => {
//     setIsLogin(!isLogin);
//     setFormData({ username: "", email: "", password: "" });
//     setAlertMessage("");
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         backgroundColor: "#fce4ec",
//         padding: "20px 0",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//       }}
//     >
//       <MDBContainer className="d-flex justify-content-center align-items-center">
//         <MDBCard style={{ maxWidth: "400px", borderRadius: "20px" }}>
//           <MDBCardBody style={{ padding: "3rem 2rem" }}>
//             <div className="text-center mb-4">
//               <h2 style={{ color: "#2c3e50", fontWeight: "600" }}>
//                 {isLogin ? "Login" : "Signup"}
//               </h2>
//               <p style={{ color: "#7f8c8d" }}>
//                 or{" "}
//                 <span
//                   onClick={toggleMode}
//                   style={{
//                     color: "#3498db",
//                     fontWeight: "600",
//                     cursor: "pointer",
//                   }}
//                 >
//                   {isLogin ? "Signup" : "Login"}
//                 </span>
//               </p>
//             </div>

//             {alertMessage && (
//               <div className={`alert alert-${alertColor} text-center`}>
//                 {alertMessage}
//               </div>
//             )}

//             <form onSubmit={handleSubmit}>
//               {!isLogin && (
//                 <div className="mb-3">
//                   <input
//                     type="email"
//                     name="email"
//                     className="form-control"
//                     placeholder="Email*"
//                     value={formData.email}
//                     onChange={handleInputChange}
//                     required
//                   />
//                 </div>
//               )}

//               <div className="mb-3">
//                 <input
//                   type="text"
//                   name="username"
//                   className="form-control"
//                   placeholder="Username*"
//                   value={formData.username}
//                   onChange={handleInputChange}
//                   required
//                 />
//               </div>

//               <div className="mb-4">
//                 <input
//                   type="password"
//                   name="password"
//                   className="form-control"
//                   placeholder="Password*"
//                   value={formData.password}
//                   onChange={handleInputChange}
//                   required
//                 />
//               </div>

//               <MDBBtn
//                 type="submit"
//                 block
//                 disabled={isLoading}
//                 style={{
//                   background: isLoading
//                     ? "#ccc"
//                     : "linear-gradient(45deg, #ff3f6c, #ff6b9d)",
//                   border: "none",
//                 }}
//               >
//                 {isLoading ? "LOADING..." : "CONTINUE"}
//               </MDBBtn>
//             </form>
//           </MDBCardBody>
//         </MDBCard>
//       </MDBContainer>
//     </div>
//   );
// };

// export default Login;
import React, { useState } from "react";
import { MDBBtn, MDBContainer, MDBCard, MDBCardBody } from "mdb-react-ui-kit";
import { useNavigate } from "react-router-dom";

interface FormData {
  username: string;
  email?: string;
  password: string;
}

const Login: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState<FormData>({
    username: "",
    email: "",
    password: "",
  });
  const [alertMessage, setAlertMessage] = useState("");
  const [alertColor, setAlertColor] = useState<"success" | "warning" | "danger" | "">("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const showAlert = (message: string, type: "success" | "warning" | "danger") => {
    setAlertMessage(message);
    setAlertColor(type);
    setTimeout(() => setAlertMessage(""), 3000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🔵 Submit Form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isLogin) {
        // LOGIN
        const response = await fetch("http://127.0.0.1:8000/login/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: formData.username,
            password: formData.password,
          }),
        });

        const data = await response.json();

        if (response.ok) {
          localStorage.setItem("access_token", data.access);
          localStorage.setItem("refresh_token", data.refresh);

          // Get user info
          const userResponse = await fetch("http://127.0.0.1:8000/user/", {
            headers: { Authorization: `Bearer ${data.access}` },
          });
          const userData = await userResponse.json();

          const loggedInUser = {
            username: userData.username,
            email: userData.email,
            is_superuser: userData.is_superuser,
          };
          localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

          // 🟢 Fetch saved cart
          const cartResponse = await fetch("http://127.0.0.1:8000/cart/", {
            headers: {
              Authorization: `Bearer ${data.access}`,
              "Content-Type": "application/json",
            },
          });
          if (cartResponse.ok) {
            const savedCart = await cartResponse.json();
            localStorage.setItem("userCart", JSON.stringify(savedCart));
            window.dispatchEvent(new Event("storage"));
          }

          showAlert("Login successful!", "success");

          // ✅ Redirect based on user role
          setTimeout(() => {
            if (userData.is_superuser) {
              navigate("/admin/dashboard");
            } else {
              navigate("/");
            }
          }, 1500);
        } else {
          showAlert(data.detail || "Invalid username or password", "danger");
        }
      } else {
        // REGISTER
        if (!formData.username || !formData.email || !formData.password) {
          showAlert("Please fill in all fields", "warning");
          setIsLoading(false);
          return;
        }

        const response = await fetch("http://127.0.0.1:8000/register/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        const data = await response.json();

        if (response.ok) {
          showAlert("Registration successful! Please login.", "success");
          setTimeout(() => {
            setIsLogin(true);
            setFormData({ username: "", email: "", password: "" });
          }, 1500);
        } else {
          showAlert(data.detail || "Registration failed.", "warning");
        }
      }
    } catch (error) {
      console.error("Error:", error);
      showAlert("Network error. Please try again.", "danger");
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({ username: "", email: "", password: "" });
    setAlertMessage("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#fce4ec",
        padding: "20px 0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <MDBContainer className="d-flex justify-content-center align-items-center">
        <MDBCard style={{ maxWidth: "400px", borderRadius: "20px" }}>
          <MDBCardBody style={{ padding: "3rem 2rem" }}>
            <div className="text-center mb-4">
              <h2 style={{ color: "#2c3e50", fontWeight: "600" }}>
                {isLogin ? "Login" : "Signup"}
              </h2>
              <p style={{ color: "#7f8c8d" }}>
                or{" "}
                <span
                  onClick={toggleMode}
                  style={{
                    color: "#3498db",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  {isLogin ? "Signup" : "Login"}
                </span>
              </p>
            </div>

            {alertMessage && (
              <div className={`alert alert-${alertColor} text-center`}>
                {alertMessage}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="mb-3">
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Email*"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              )}

              <div className="mb-3">
                <input
                  type="text"
                  name="username"
                  className="form-control"
                  placeholder="Username*"
                  value={formData.username}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="mb-4">
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Password*"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <MDBBtn
                type="submit"
                block
                disabled={isLoading}
                style={{
                  background: isLoading
                    ? "#ccc"
                    : "linear-gradient(45deg, #ff3f6c, #ff6b9d)",
                  border: "none",
                }}
              >
                {isLoading ? "LOADING..." : "CONTINUE"}
              </MDBBtn>
            </form>
          </MDBCardBody>
        </MDBCard>
      </MDBContainer>
    </div>
  );
};

export default Login;
