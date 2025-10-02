// import React from "react";

// const Login = () => {
//   const backendUrl = "http://localhost:8080"; // Spring Boot backend

//   return (
//     <div 
//       className="d-flex justify-content-center align-items-center vh-100" 
//       style={{
//         background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//       }}
//     >
//       <div 
//         className="card shadow-lg p-4 text-center" 
//         style={{ width: "100%", maxWidth: "400px", borderRadius: "15px" }}
//       >
//         <h2 className="mb-4" style={{ color: "#333", fontWeight: "600" }}>
//           Welcome Back 👋
//         </h2>
//         <p style={{ color: "#555" }}>Login using your social account</p>

//         <a
//           href={`${backendUrl}/oauth2/authorization/google`}
//           className="btn btn-danger d-flex align-items-center justify-content-center mb-3"
//           style={{
//             fontSize: "1rem",
//             borderRadius: "10px",
//             height: "45px",
//             fontWeight: "500",
//           }}
//         >
//           <i className="bi bi-google me-2"></i> Continue with Google
//         </a>

//         <a
//           href={`${backendUrl}/oauth2/authorization/github`}
//           className="btn btn-dark d-flex align-items-center justify-content-center"
//           style={{
//             fontSize: "1rem",
//             borderRadius: "10px",
//             height: "45px",
//             fontWeight: "500",
//           }}
//         >
//           <i className="bi bi-github me-2"></i> Continue with GitHub
//         </a>
//       </div>
//     </div>
//   );
// };

// export default Login;
// Login.jsx
import React from "react";

const Login = () => {
  const backendUrl = "http://localhost:8080"; // Spring Boot backend

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-lg p-4 text-center" style={{ width: "100%", maxWidth: "400px" }}>
        <h2>Welcome Back 👋</h2>
        <p>Login using your social account</p>

        <a href={`${backendUrl}/oauth2/authorization/google`} className="btn btn-danger mb-3">
          Continue with Google
        </a>

        <a href={`${backendUrl}/oauth2/authorization/github`} className="btn btn-dark">
          Continue with GitHub
        </a>
      </div>
    </div>
  );
};

export default Login;
