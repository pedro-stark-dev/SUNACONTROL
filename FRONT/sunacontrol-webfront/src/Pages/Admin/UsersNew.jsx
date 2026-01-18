import React from 'react'
import { FaDownload, FaPlus, FaUpload, FaUsers } from 'react-icons/fa'
import GlobalCard from '../../Components/Cards/GlobalCard'
import Sidebar from '../../Components/Sidebar/SIdebar'
import CreationCard from '../../Components/Cards/CreationCard'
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
                            { name: "cpf", label: "CPF", type: "text" },
                            { name: "password", label: "Senha", type: "password" },
                            { name: "password", label: "Confirmar Senha", type: "password" },
                            {
                                name: "role",
                                label: "Cargo",
                                type: "select",
                                options: [
                                    { label: "Admin", value: "admin" },
                                    { label: "Vendedor", value: "seller" },
                                    { label: "Operador Corte", value: "cutter" },
                                    { label: "Operador Extrusão", value: "extruder" },
                                ],
                            },
                        ]}
                        onSubmit={(data) => console.log(data)} />
                </div>
            </main>
        </div>
    )
}

export default UsersNew