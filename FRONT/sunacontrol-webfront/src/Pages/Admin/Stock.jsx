import React, { useState } from 'react'
import { FaCalendarAlt, FaEye, FaEdit, FaTrash, FaUsers, FaDownload, FaPlus, FaBoxes } from 'react-icons/fa'

import Sidebar from '../../Components/Sidebar/SIdebar'
import GlobalCard from '../../Components/Cards/GlobalCard'
import Table from '../../Components/Table/Table'

const Stock = () => {

  const [items] = useState([
    {
      id: 1,
      name: "Farinha de Trigo",
      quantity: 25,
      entry_date: "2023-09-01",
      updated_at: "2023-10-10",
      type: "Ingrediente",
      description: "Farinha tipo 1",
      status: "ativo"
    },
    {
      id: 2,
      name: "Chocolate em Pó",
      quantity: 8,
      entry_date: "2023-09-15",
      updated_at: "2023-10-05",
      type: "Ingrediente",
      description: "Chocolate 50% cacau",
      status: "baixo"
    }
  ])

  const columns = [
    {
      key: "name",
      label: "Nome",
      sortable: true
    },
    {
      key: "quantity",
      label: "Quantidade",
      sortable: true
    },
    {
      key: "type",
      label: "Tipo",
      sortable: true
    },
    {
      key: "entry_date",
      label: "Data de Entrada",
      sortable: true,
      render: (value) => (
        <div className="flex items-center">
          <FaCalendarAlt className="text-gray-400 mr-2" />
          {new Date(value).toLocaleDateString('pt-BR')}
        </div>
      )
    },
    {
      key: "updated_at",
      label: "Última Atualização",
      sortable: true,
      render: (value) => (
        <div className="flex items-center">
          <FaCalendarAlt className="text-gray-400 mr-2" />
          {new Date(value).toLocaleDateString('pt-BR')}
        </div>
      )
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (value) => (
        <span
          className={`px-2 py-1 rounded text-sm font-semibold ${
            value === 'ativo'
              ? 'bg-green-100 text-green-700'
              : 'bg-yellow-100 text-yellow-700'
          }`}
        >
          {value}
        </span>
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
                                <FaBoxes className="mr-3 text-blue-600" />
                                Gerenciamento de Estoque
                            </h1>
                            <p className="text-gray-600 mt-2">
                                Gerencie o estoque do sistema.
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
                                Novo Item
                            </button>
                        </div>
                    </div>

                    {/* Cards de estatísticas */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        <GlobalCard/>
                        <GlobalCard/>
                        <GlobalCard/>
                        <GlobalCard/>
                    </div>

                </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <Table
            title="Estoque"
            columns={columns}
            data={items}
            itemsPerPage={5}
            striped
            hoverable
            onView={(item) => console.log('Ver item:', item)}
            onEdit={(item) => console.log('Editar item:', item)}
            onDelete={(item) => console.log('Apagar item:', item)}
          />
        </div>
      </main>
    </div>
  )
}

export default Stock
