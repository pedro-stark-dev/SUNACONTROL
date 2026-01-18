import React, { useState } from 'react'
import { FaIndustry, FaRobot,FaDownload,FaPlus} from 'react-icons/fa'

import Sidebar from '../../Components/Sidebar/SIdebar'
import GlobalCard from '../../Components/Cards/GlobalCard'
import Table from '../../Components/Table/Table'

const Machines = () => {

  const [machines] = useState([
    {
      id: 1,
      name: "Misturadora Industrial",
      type: "Misturador",
      manufacturer: "TechFoods",
      manufacturer_contact: "(11) 99999-8888",
      model: "MX-500",
      serial_number: "TF-2023-001"
    },
    {
      id: 2,
      name: "Forno Elétrico",
      type: "Forno",
      manufacturer: "HeatPro",
      manufacturer_contact: "(21) 98888-7777",
      model: "HP-300",
      serial_number: "HP-2022-045"
    }
  ])

  const columns = [
    {
      key: "name",
      label: "Nome da Máquina",
      sortable: true
    },
    {
      key: "type",
      label: "Tipo",
      sortable: true
    },
    {
      key: "manufacturer",
      label: "Fabricante",
      sortable: true
    },
    {
      key: "manufacturer_contact",
      label: "Contato do Fabricante",
      sortable: false
    },
    {
      key: "model",
      label: "Modelo",
      sortable: true
    },
    {
      key: "serial_number",
      label: "Nº de Série",
      sortable: true,
      render: (value) => (
        <div className="flex items-center">
          <FaIndustry className="text-gray-400 mr-2" />
          <span className="font-mono">{value}</span>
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
                <FaRobot className="mr-3 text-blue-600" />
                Gerenciamento de Máquinas
              </h1>
              <p className="text-gray-600 mt-2">
                Gerencie as Máquinas registradas no sistema.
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
                Nova Máquina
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
            title="Máquinas"
            columns={columns}
            data={machines}
            itemsPerPage={5}
            striped
            hoverable
            onView={(machine) => console.log('Ver máquina:', machine)}
            onEdit={(machine) => console.log('Editar máquina:', machine)}
            onDelete={(machine) => console.log('Apagar máquina:', machine)}
          />
        </div>
      </main>
    </div>
  )
}

export default Machines
