import React, { useState } from 'react';
import { 
  FaUsers, 
  FaPlus, 
  FaDownload, 
  FaFilter, 
  FaSearch, 
  FaUserEdit, 
  FaUserCheck, 
  FaUserTimes,
  FaEllipsisH,
  FaUserTag,
  FaCalendarAlt,
  FaIdCard,
  FaChartLine
} from 'react-icons/fa';
import Sidebar from '../../Components/Sidebar/SIdebar';
import Table from '../../Components/Table/Table';
import Modal from '../../Components/Modal/Modal';
import NewUsersCard from '../../Components/Cards/NewUsersCard';
import TotalUsersCard from '../../Components/Cards/TotalUsersCard';
import UsersCard from '../../Components/Cards/UsersCard';
import AdminsCard from '../../Components/Cards/AdminsCard';

const Users = () => {
  const [users, setUsers] = useState([
    { 
      id: 1, 
      nome: "João Silva", 
      cpf: "123.456.789-00", 
      role: "Admin", 
      data_cadastro: "2023-10-01",
      status: "ativo",
      email: "joao@empresa.com",
      telefone: "(11) 99999-9999"
    },
    { 
      id: 2, 
      nome: "Mariane Santos", 
      cpf: "153.453.729-00", 
      role: "Gerente", 
      data_cadastro: "2023-10-05",
      status: "ativo",
      email: "mariane@empresa.com",
      telefone: "(11) 98888-8888"
    },
    { 
      id: 3, 
      nome: "Paulo Costa", 
      cpf: "140.102.103-09", 
      role: "Vendedor", 
      data_cadastro: "2023-10-10",
      status: "inativo",
      email: "paulo@empresa.com",
      telefone: "(11) 97777-7777"
    },
    { 
      id: 4, 
      nome: "Ana Oliveira", 
      cpf: "987.654.321-00", 
      role: "Analista", 
      data_cadastro: "2023-09-15",
      status: "ativo",
      email: "ana@empresa.com",
      telefone: "(11) 96666-6666"
    },
    { 
      id: 5, 
      nome: "Carlos Mendes", 
      cpf: "456.789.123-00", 
      role: "Supervisor", 
      data_cadastro: "2023-09-20",
      status: "ativo",
      email: "carlos@empresa.com",
      telefone: "(11) 95555-5555"
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const columns = [
    { 
      key: "nome", 
      label: "Nome", 
      sortable: true,
      render: (value, row) => (
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center mr-3">
            <span className="text-white text-sm font-semibold">
              {row.nome.charAt(0)}
            </span>
          </div>
          <div>
            <div className="font-medium text-gray-900">{value}</div>
            <div className="text-sm text-gray-500">{row.email}</div>
          </div>
        </div>
      )
    },
    { 
      key: "cpf", 
      label: "CPF", 
      sortable: true,
      render: (value) => (
        <div className="flex items-center">
          <FaIdCard className="text-gray-400 mr-2" />
          <span className="font-mono">{value}</span>
        </div>
      )
    },
    { 
      key: "role", 
      label: "Função", 
      sortable: true,
      render: (value) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          value === 'Admin' 
            ? 'bg-purple-100 text-purple-800 border border-purple-200'
            : value === 'Gerente'
            ? 'bg-blue-100 text-blue-800 border border-blue-200'
            : value === 'Supervisor'
            ? 'bg-green-100 text-green-800 border border-green-200'
            : 'bg-gray-100 text-gray-800 border border-gray-200'
        }`}>
          <FaUserTag className="inline mr-1" />
          {value}
        </span>
      )
    },
    { 
      key: "status", 
      label: "Status", 
      sortable: true,
      render: (value) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          value === 'ativo'
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800'
        }`}>
          {value === 'ativo' ? 'Ativo' : 'Inativo'}
        </span>
      )
    },
    { 
      key: "data_cadastro", 
      label: "Cadastro", 
      sortable: true,
      render: (value) => (
        <div className="flex items-center">
          <FaCalendarAlt className="text-gray-400 mr-2" />
          {new Date(value).toLocaleDateString('pt-BR')}
        </div>
      )
    },
    { 
      key: "telefone", 
      label: "Contato", 
      sortable: true
    }
  ];


  const handleEdit = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleDelete = (user) => {
    if (window.confirm(`Tem certeza que deseja excluir ${user.nome}?`)) {
      setUsers(users.filter(u => u.id !== user.id));
    }
  };

  const handleStatusToggle = (user) => {
    setUsers(users.map(u => 
      u.id === user.id 
        ? { ...u, status: u.status === 'ativo' ? 'inativo' : 'ativo' }
        : u
    ));
  };

  const handleAddUser = () => {
    setSelectedUser(null);
    setIsModalOpen(true);
  };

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
                Gerenciamento de Usuários
              </h1>
              <p className="text-gray-600 mt-2">
                Gerencie os usuários do sistema e suas permissões de acesso
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center">
                <FaDownload className="mr-2" />
                Exportar
              </button>
              <button 
                onClick={handleAddUser}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all shadow-lg hover:shadow-xl flex items-center"
              >
                <FaPlus className="mr-2" />
                Novo Usuário
              </button>
            </div>
          </div>

          {/* Cards de estatísticas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <TotalUsersCard/>
            <UsersCard/>
            <AdminsCard/>
            <NewUsersCard/>
          </div>

        </div>

        {/* Tabela de Usuários */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <Table
            title="Usuários do Sistema"
            columns={columns}
            data={users}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onView={(user) => console.log('Visualizar:', user)}
            showActions={true}
            itemsPerPage={5}
            striped={true}
            hoverable={true}
            customActions={[
              {
                icon: <FaUserEdit />,
                label: 'Editar',
                onClick: handleEdit,
                color: 'text-blue-600 hover:bg-blue-100'
              },
              {
                icon: <FaUserCheck />,
                label: 'Alternar Status',
                onClick: handleStatusToggle,
                color: 'text-green-600 hover:bg-green-100'
              },
              {
                icon: <FaUserTimes />,
                label: 'Excluir',
                onClick: handleDelete,
                color: 'text-red-600 hover:bg-red-100'
              },
              {
                icon: <FaEllipsisH />,
                label: 'Mais',
                onClick: (user) => console.log('Mais ações:', user),
                color: 'text-gray-600 hover:bg-gray-100'
              }
            ]}
          />
        </div>
       
      </main>

      {/* Modal para adicionar/editar usuário */}
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={selectedUser ? "Editar Usuário" : "Novo Usuário"}
        >
          <div className="p-4">
            {/* Conteúdo do modal aqui */}
            <p>Formulário de usuário...</p>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Users;