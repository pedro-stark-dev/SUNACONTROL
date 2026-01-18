import React, { useState } from 'react'
import {
  FaEye,
  FaEdit,
  FaTrash,
  FaCalendarAlt,
  FaFileInvoice,
  FaDownload,
  FaPlus
} from 'react-icons/fa'

import Sidebar from '../../Components/Sidebar/SIdebar'
import GlobalCard from '../../Components/Cards/GlobalCard'
import Table from '../../Components/Table/Table'

const Recipe = () => {

  const [recipes] = useState([
    {
      id: 1,
      name: "Bolo de Chocolate",
      created_at: "2023-10-01",
      updated_at: "2023-10-10",
      status: "ativa"
    },
    {
      id: 2,
      name: "Lasanha",
      created_at: "2023-09-15",
      updated_at: "2023-09-20",
      status: "inativa"
    }
  ])

  const columns = [
    {
      key: "name",
      label: "Nome da Receita",
      sortable: true
    },
    {
      key: "created_at",
      label: "Data de Cadastro",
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
        <span className={`px-2 py-1 rounded text-sm font-semibold ${value === 'ativa'
          ? 'bg-green-100 text-green-700'
          : 'bg-red-100 text-red-700'
          }`}>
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
                <FaFileInvoice className="mr-3 text-blue-600" />
                Gerenciamento de Receitas
              </h1>
              <p className="text-gray-600 mt-2">
                Gerencie as receitas do sistema.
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
                Nova Receita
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
            title="Receitas"
            columns={columns}
            data={recipes}
            itemsPerPage={5}
            striped
            hoverable
            showActions
            onView={(recipe) => console.log('Ver receita:', recipe)}
            onEdit={(recipe) => console.log('Editar receita:', recipe)}
            onDelete={(recipe) => console.log('Apagar receita:', recipe)}
            customActions={[
              {
                icon: <FaEye />,
                label: 'Ver',
                onClick: (recipe) => console.log('Ver receita:', recipe),
                color: 'text-blue-600 hover:bg-blue-100'
              },
              {
                icon: <FaEdit />,
                label: 'Editar',
                onClick: (recipe) => console.log('Editar receita:', recipe),
                color: 'text-yellow-600 hover:bg-yellow-100'
              },
              {
                icon: <FaTrash />,
                label: 'Apagar',
                onClick: (recipe) => console.log('Apagar receita:', recipe),
                color: 'text-red-600 hover:bg-red-100'
              }
            ]}
          />
        </div>
      </main>
    </div>
  )
}

export default Recipe
