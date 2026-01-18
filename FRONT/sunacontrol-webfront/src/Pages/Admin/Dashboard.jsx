// src/Pages/Admin/Dashboard.jsx
import React from 'react';
import Sidebar from '../../Components/Sidebar/SIdebar';
import GlobalCard from '../../Components/Cards/GlobalCard';
import GlobalGraph from '../../Components/Chart/GlobalGraph';
import { FaDownload, FaEye, FaGoogle, FaInvision } from 'react-icons/fa';

const Dashboard = () => {
  const dashboardData = [
    { date: '01/01', vendas: 4000, producao: 2400 },
    { date: '02/01', vendas: 3000, producao: 1398 },
    { date: '03/01', vendas: 2000, producao: 9800 },
    { date: '04/01', vendas: 2780, producao: 3908 },
  ];
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Conteúdo principal */}
      <main className="flex-1 p-6">
        {/* Cards*/}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                <FaEye className="mr-3 text-blue-600" />
                Visão Geral
              </h1>
              <p className="text-gray-600 mt-2">
                
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center">
                <FaDownload className="mr-2" />
                Exportar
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
        {/*gráfico de Vendas*/}
        <div>
          <GlobalGraph
            title="Evolução de Vendas"
            data={dashboardData}
            xKey="date"
            yKey="vendas"
            color="#10b981" // Verde para vendas
          />
          <GlobalGraph
            title="Volume de Produção"
            data={dashboardData}
            xKey="date"
            yKey="producao"
            color="#ef4444" // Vermelho para produção
          />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
