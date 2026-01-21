import React, { useState } from 'react'
import Sidebar from '../../Components/Sidebar/SIdebar'
import CreationCard from '../../Components/Cards/CreationCard'
import apiClient from '../../Services/Api'
import TotalUsersCard from '../../Components/Cards/TotalUsersCard'
import UsersCard from '../../Components/Cards/UsersCard'
import AdminsCard from '../../Components/Cards/AdminsCard'
import NewUsersCard from '../../Components/Cards/NewUsersCard'
import { FaUsers, FaUpload, FaCheckCircle, FaExclamationTriangle, FaUserPlus } from 'react-icons/fa'

const UsersNew = () => {
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState(null)

    const handleSubmit = async (data) => {
        // Validação de senhas
        if (data.password !== data.confirmPassword) {
            setError('As senhas não coincidem')
            return
        }

        // Validação de CPF (exemplo básico)
        if (!data.cpf || data.cpf.replace(/\D/g, '').length !== 11) {
            setError('CPF inválido. Digite 11 números.')
            return
        }

        setLoading(true)
        setError(null)
        setSuccess(false)

        try {
            const res = await apiClient.post('/users', {
                nome: data.name,
                apelido: data.apelido,
                cpf: data.cpf.replace(/\D/g, ''),
                senha: data.password,
                role: data.role,
            })

            console.log('Usuário criado:', res.data)
            
            // Feedback de sucesso
            setSuccess(true)
            
            // Limpar formulário após sucesso
            setTimeout(() => {
                setSuccess(false)
                // Aqui você poderia adicionar lógica para limpar o formulário
                // se o CreationCard suportar via prop
            }, 3000)

        } catch (err) {
            const errorMessage = err.response?.data?.message || 
                               err.response?.data?.error ||
                               'Erro ao criar usuário. Tente novamente.'
            setError(errorMessage)
        } finally {
            setLoading(false)
        }
    }

    const roleOptions = [
        { label: "Admin", value: "1", description: "Acesso total ao sistema" },
        { label: "Vendedor", value: "2", description: "Acesso a vendas e clientes" },
        { label: "Operador Corte", value: "3", description: "Acesso ao módulo de corte" },
        { label: "Operador Extrusão", value: "4", description: "Acesso ao módulo de extrusão" },
    ]

    return (
        <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <Sidebar />

            <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
                {/* Cabeçalho */}
                <div className="mb-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div className="flex items-center">
                            <div className="p-3 bg-blue-100 rounded-xl mr-4">
                                <FaUsers className="text-2xl text-blue-600" />
                            </div>
                            <div>
                                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                                    Adição de Usuários
                                </h1>
                                <p className="text-gray-600 mt-1">
                                    Adicione novos usuários ao sistema.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <button 
                                className="px-5 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 flex items-center shadow-sm hover:shadow-md"
                                onClick={() => {/* Implementar importação */}}
                            >
                                <FaUpload className="mr-2" />
                                Importar CSV
                            </button>
                            <button 
                                className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center shadow-sm hover:shadow-md"
                                onClick={() => {/* Implementar ajuda */}}
                            >
                                <FaUserPlus className="mr-2" />
                                Guia de Cargos
                            </button>
                        </div>
                    </div>

                    {/* Cards de estatísticas */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        <TotalUsersCard />
                        <UsersCard />
                        <AdminsCard />
                        <NewUsersCard />
                    </div>
                </div>

                {/* Mensagens de feedback */}
                {success && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center animate-fade-in">
                        <FaCheckCircle className="text-green-500 mr-3 text-xl" />
                        <div>
                            <p className="font-medium text-green-800">Usuário criado com sucesso!</p>
                            <p className="text-sm text-green-600">O novo usuário já pode acessar o sistema.</p>
                        </div>
                    </div>
                )}

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center animate-fade-in">
                        <FaExclamationTriangle className="text-red-500 mr-3 text-xl" />
                        <div>
                            <p className="font-medium text-red-800">Erro ao criar usuário</p>
                            <p className="text-sm text-red-600">{error}</p>
                        </div>
                    </div>
                )}

                {/* Card de Criação */}
                <div className="flex justify-center">
                    <div className="w-full max-w-4xl">
                        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200 flex flex-col items-center">
                            <div className="text-center mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                    Cadastro de Novo Usuário
                                </h2>
                                <p className="text-gray-600">
                                    Preencha os dados abaixo para adicionar um novo usuário ao sistema
                                </p>
                            </div>

                            <CreationCard
                                title=""
                                fields={[
                                    { 
                                        name: "name", 
                                        label: "Nome Completo", 
                                        type: "text",
                                        placeholder: "Digite o nome completo",
                                        required: true 
                                    },
                                    { 
                                        name: "apelido", 
                                        label: "Apelido", 
                                        type: "text",
                                        placeholder: "Como o usuário será chamado",
                                        required: true 
                                    },
                                    { 
                                        name: "cpf", 
                                        label: "CPF", 
                                        type: "text",
                                        placeholder: "000.000.000-00",
                                        mask: "999.999.999-99",
                                        required: true 
                                    },
                                    { 
                                        name: "password", 
                                        label: "Senha", 
                                        type: "password",
                                        placeholder: "Mínimo 6 caracteres",
                                        required: true 
                                    },
                                    { 
                                        name: "confirmPassword", 
                                        label: "Confirmar Senha", 
                                        type: "password",
                                        placeholder: "Digite a senha novamente",
                                        required: true 
                                    },
                                    {
                                        name: "role",
                                        label: "Cargo e Permissões",
                                        type: "select",
                                        options: roleOptions,
                                        required: true
                                    },
                                ]}
                                onSubmit={handleSubmit}
                                submitText={loading ? "Criando..." : "Criar Usuário"}
                                submitIcon={FaUserPlus}
                                disabled={loading}
                                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                            />

                            {/* Informações adicionais */}
                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                                    <FaExclamationTriangle className="mr-2 text-yellow-500" />
                                    Informações importantes
                                </h3>
                                <ul className="space-y-2 text-sm text-gray-600">
                                    <li className="flex items-start">
                                        <span className="text-blue-500 mr-2">•</span>
                                        O CPF será usado como credencial de login
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-blue-500 mr-2">•</span>
                                        A senha deve ter no mínimo 6 caracteres
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-blue-500 mr-2">•</span>
                                        As permissões podem ser ajustadas posteriormente por um Admnistrador.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Estilos adicionais */}
            <style jsx>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.3s ease-out;
                }
            `}</style>
        </div>
    )
}

export default UsersNew