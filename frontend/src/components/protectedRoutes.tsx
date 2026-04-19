import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// import { Navigate } from "react-router-dom";

// export default function ProtectedRoute({ children }) {
//   const token = localStorage.getItem("token");

//   // 🟢 DEV MODE BYPASS (TEMP)
//   const DEV_MODE = true;

//   if (DEV_MODE) {
//     return children;
//   }

//   if (!token) {
//     return <Navigate to="/login" replace />;
//   }

//   return children;
// }