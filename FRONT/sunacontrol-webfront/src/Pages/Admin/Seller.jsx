import React, { useState } from 'react'
import { FaCalendarAlt, FaDownload, FaPlus, FaShoppingCart } from 'react-icons/fa'

import Sidebar from '../../Components/Sidebar/SIdebar'
import GlobalCard from '../../Components/Cards/GlobalCard'
import Table from '../../Components/Table/Table'

const Seller = () => {

    const [sales] = useState([
        {
            id: 1,
            client: "João Silva",
            product: "Bolo de Chocolate",
            payment_method: "Cartão",
            payment_type: "Crédito",
            value: 45.90,
            sale_date: "2023-10-10"
        },
        {
            id: 2,
            client: "Maria Souza",
            product: "Lasanha",
            payment_method: "Pix",
            payment_type: "À vista",
            value: 62.00,
            sale_date: "2023-10-12"
        }
    ])

    const columns = [
        {
            key: "client",
            label: "Cliente",
            sortable: true
        },
        {
            key: "product",
            label: "Produto",
            sortable: true
        },
        {
            key: "payment_method",
            label: "Forma de Pagamento",
            sortable: true
        },
        {
            key: "payment_type",
            label: "Tipo de Pagamento",
            sortable: true
        },
        {
            key: "value",
            label: "Valor",
            sortable: true,
            render: (value) => (
                <span className="font-semibold text-green-700">
                    R$ {value.toFixed(2)}
                </span>
            )
        },
        {
            key: "sale_date",
            label: "Data da Venda",
            sortable: true,
            render: (value) => (
                <div className="flex items-center">
                    <FaCalendarAlt className="text-gray-400 mr-2" />
                    {new Date(value).toLocaleDateString('pt-BR')}
                </div>
            )
        }
    ]

    return (
        <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <Sidebar />

            <main className="flex-1 p-6 lg:p-8">
                {/* Cards*/}
                <div className="mb-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                                <FaShoppingCart className="mr-3 text-blue-600" />
                                Gerenciamento de Vendas
                            </h1>
                            <p className="text-gray-600 mt-2">
                                Gerencie as vendas do sistema.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center">
                                <FaDownload className="mr-2" />
                                Exportar
                            </button>
                            <button

                                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all shadow-lg hover:shadow-xl flex items-center"
                            >
                                <FaPlus className="mr-2" />
                                Nova Venda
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

                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                    <Table
                        title="Vendas"
                        columns={columns}
                        data={sales}
                        itemsPerPage={5}
                        striped
                        hoverable
                        onView={(sale) => console.log('Ver venda:', sale)}
                        onEdit={(sale) => console.log('Editar venda:', sale)}
                        onDelete={(sale) => console.log('Apagar venda:', sale)}
                    />
                </div>
            </main>
        </div>
    )
}

export default Seller
