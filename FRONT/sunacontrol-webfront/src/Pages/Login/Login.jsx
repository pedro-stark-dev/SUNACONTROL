// src/pages/Login/Login.jsx
import React, { useContext, useState } from "react";
import AuthContext from "../../Contexts/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { FaUser, FaLock, FaEye, FaEyeSlash, FaSignInAlt } from "react-icons/fa";
import { jwtDecode } from "jwt-decode";
const Login = () => {
    const { login, loading } = useContext(AuthContext);
    const navigate = useNavigate();

    const [cpf, setCpf] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const formatCPF = (value) => {
        const numbers = value.replace(/\D/g, "");
        if (numbers.length <= 3) return numbers;
        if (numbers.length <= 6) return `${numbers.slice(0, 3)}.${numbers.slice(3)}`;
        if (numbers.length <= 9) return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6)}`;
        return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6, 9)}-${numbers.slice(9, 11)}`;
    };

    const handleCPFChange = (e) => {
        const formattedValue = formatCPF(e.target.value);
        setCpf(formattedValue);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitted(true);
        setError(null);

        const cpfNumbers = cpf.replace(/\D/g, "");
        if (cpfNumbers.length !== 11) {
            setError("CPF inválido. Deve conter 11 dígitos.");
            return;
        }

        if (password.length < 4) {
            setError("A senha deve ter pelo menos 4 caracteres.");
            return;
        }

        const success = await login(cpfNumbers, password);

        if (success) {
            // pega token do localStorage (ou do estado)
            const accessToken = localStorage.getItem("access_token");
            const decoded = jwtDecode(accessToken); 
            console.log(decoded.roles);
            // Redireciona dependendo do role
            if (decoded.roles.includes("ADMIN")) {
                navigate("/admin/dashboard");
            } else if (decoded.roles.includes("VENDEDOR")) {
                navigate("/seller/dashboard");
            } else if (decoded.roles.includes("OPERADOR_EXTRUSAO")) {
                navigate("/extruder/dashboard");
            } else if (decoded.roles.includes("OPERADOR_CORTE")) {
                navigate("/cutter/dashboard");
            }else {
                navigate("/user/dashboard");
            }
        } else {
            setError("CPF ou senha incorretos!");
        }
    };
    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4">
            <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-700">
                {/* Cabeçalho com logo/ícone */}
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                        <FaUser className="text-2xl text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">Bem-vindo</h1>
                    <p className="text-gray-400 text-center">Faça login para acessar sua conta</p>
                </div>

                {/* Mensagem de erro */}
                {error && (
                    <div className="bg-red-900/50 border border-red-700 text-white p-4 mb-6 rounded-xl flex items-start">
                        <div className="mr-3 mt-1">
                            <div className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center">
                                <span className="text-xs font-bold">!</span>
                            </div>
                        </div>
                        <div className="flex-1">
                            <p className="font-medium">{error}</p>
                            <p className="text-sm text-red-300 mt-1">Verifique suas credenciais e tente novamente.</p>
                        </div>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Campo CPF */}
                    <div>
                        <label className="block text-gray-300 text-sm font-medium mb-2" htmlFor="cpf">
                            CPF
                        </label>
                        <div className="relative">
                            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                                <FaUser />
                            </div>
                            <input
                                id="cpf"
                                type="text"
                                placeholder="000.000.000-00"
                                value={cpf}
                                onChange={handleCPFChange}
                                className="w-full pl-12 pr-4 py-3.5 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                required
                                maxLength="14"
                            />
                        </div>
                        {isSubmitted && cpf.replace(/\D/g, "").length !== 11 && (
                            <p className="text-red-400 text-sm mt-2">Formato: 000.000.000-00</p>
                        )}
                    </div>

                    {/* Campo Senha */}
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-gray-300 text-sm font-medium" htmlFor="password">
                                Senha
                            </label>
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="text-blue-400 text-sm font-medium hover:text-blue-300 transition-colors flex items-center"
                            >
                                {showPassword ? (
                                    <>
                                        <FaEyeSlash className="mr-1" /> Ocultar
                                    </>
                                ) : (
                                    <>
                                        <FaEye className="mr-1" /> Mostrar
                                    </>
                                )}
                            </button>
                        </div>
                        <div className="relative">
                            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                                <FaLock />
                            </div>
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Digite sua senha"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-12 pr-12 py-3.5 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                required
                            />
                        </div>
                    </div>

                    {/* Botão de Login */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white p-4 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-blue-500/25 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <>
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                                Autenticando...
                            </>
                        ) : (
                            <>
                                <FaSignInAlt className="mr-3" />
                                Entrar na Conta
                            </>
                        )}
                    </button>
                </form>

                {/* Rodapé */}
                <div className="mt-8 pt-6 border-t border-gray-700">
                    <p className="text-gray-500 text-center text-xs mt-4">
                        Ao fazer login, você concorda com nossos Termos de Serviço e Política de Privacidade.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;