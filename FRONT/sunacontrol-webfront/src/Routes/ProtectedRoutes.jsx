import React from "react";
import { Navigate } from "react-router-dom";
import {jwtDecode as JwtDecode} from "jwt-decode";

const ProtectedRoutes = ({ children, allowedRoles = [] }) => {
  const token = localStorage.getItem("access_token");

  if (!token) {
    // sem token, não logado
    return <Navigate to="/" replace />;
  }

  try {
    const decoded = JwtDecode(token);
    const roles = decoded.roles || [];

    // se allowedRoles foi passado e o usuário não tem role
    if (allowedRoles.length > 0 && !roles.some(r => allowedRoles.includes(r))) {
      return <Navigate to="/" replace />;
    }

    // tudo certo, renderiza os filhos
    return children;
  } catch (err) {
    console.error("Token inválido", err);
    return <Navigate to="/" replace />;
  }
};

export default ProtectedRoutes;
