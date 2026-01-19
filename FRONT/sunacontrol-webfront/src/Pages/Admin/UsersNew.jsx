import React from 'react'
import { FaUpload, FaUsers } from 'react-icons/fa'
import GlobalCard from '../../Components/Cards/GlobalCard'
import Sidebar from '../../Components/Sidebar/SIdebar'
import CreationCard from '../../Components/Cards/CreationCard'
import apiClient from '../../Services/Api'
const UsersNew = () => {
    return (
        <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Sidebar */}
            <Sidebar />

            {/* Conteúdo principal */}
            <main className="flex-1 p-6 lg:p-8">
                {/* Cabeçalho */}
                <div className="mb-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                                <FaUsers className="mr-3 text-blue-600" />
                                Adição de Usuários
                            </h1>
                            <p className="text-gray-600 mt-2">
                                Adicione Usuários no sistema.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center">
                                <FaUpload className="mr-2" />
                                Importar
                            </button>
                        </div>
                    </div>

                    {/* Cards de estatísticas */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        <GlobalCard />
                        <GlobalCard />
                        <GlobalCard />
                        <GlobalCard />
                    </div>

                </div>
                {/* Menu de Criação de Usuario */}
                <div className="flex justify-center">
                    <CreationCard
                        title="Create User"
                        fields={[
                            { name: "name", label: "Nome", type: "text" },
                            { name: "apelido", label: "Apelido", type: "text" },
                            { name: "cpf", label: "CPF", type: "text" },
                            { name: "password", label: "Senha", type: "password" },
                            { name: "confirmPassword", label: "Confirmar Senha", type: "password" },
                            {
                                name: "role",
                                label: "Cargo",
                                type: "select",
                                options: [
                                    { label: "Admin", value: "1" },
                                    { label: "Vendedor", value: "2" },
                                    { label: "Operador Corte", value: "3" },
                                    { label: "Operador Extrusão", value: "4" },
                                ],
                            },
                        ]}
                        onSubmit={async (data) => {
                            try {
                                const res = await apiClient.post('/users', {
                                    nome: data.name,
                                    apelido: data.apelido,
                                    cpf: data.cpf,
                                    senha: data.password,
                                    role: data.role,
                                })

                                console.log('Usuário criado:', res.data)
                            } catch (err) {
                                if (err.response) {
                                    console.error(err.response.data)
                                } else {
                                    console.error('Erro de conexão')
                                }
                            }
                        }}
                    />
                </div>
            </main>
        </div>
    )
}

export default UsersNew