import React, { useEffect, useState } from 'react';
import {
  FaUsers,
  FaPlus,
  FaDownload,
  FaUserEdit,
  FaUserCheck,
  FaUserTimes,
  FaEllipsisH,
  FaCalendarAlt,
  FaIdCard,
  FaSuitcase,
  FaIdBadge
} from 'react-icons/fa';
import Sidebar from '../../Components/Sidebar/SIdebar'; // Corrigido o nome do arquivo
import Table from '../../Components/Table/Table';
import Modal from '../../Components/Modal/Modal';
import NewUsersCard from '../../Components/Cards/NewUsersCard';
import TotalUsersCard from '../../Components/Cards/TotalUsersCard';
import UsersCard from '../../Components/Cards/UsersCard';
import AdminsCard from '../../Components/Cards/AdminsCard';
import apiClient from '../../Services/Api';
import UserForm from '../../Components/Forms/User/UserForm';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true)
  const [editingUser, setEditingUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    id: 1,
    nome: '',
    apelido: '',
    cpf: '',
    senha: '',
    role: 1
  });

  const columns = [
    {
      key: "nome",
      label: "Nome",
      sortable: true,
      render: (value, row) => (
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center mr-3">
            <span className="text-white text-sm font-semibold">
              {row.nome?.charAt(0) || 'U'}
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
      key: "apelido",
      label: "Apelido",
      sortable: true,
      render: (value) => (
        <div className="flex items-center">
          <FaIdBadge className="text-gray-400 mr-2" />
          <span className="font-mono">{value || '-'}</span>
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
        <div className="flex items-center">
          <FaSuitcase className="text-gray-400 mr-2" />
          <span className="font-mono">{value}</span>
        </div>
      )
    },
    {
      key: "data_cadastro",
      label: "Cadastro",
      sortable: true,
      render: (value) => (
        <div className="flex items-center">
          <FaCalendarAlt className="text-gray-400 mr-2" />
          {value ? new Date(value).toLocaleDateString('pt-BR') : 'N/A'}
        </div>
      )
    }
  ];


  const handleEdit = (user) => {
    setEditingUser(user);

    setFormData({
      id: user.id || '',
      nome: user.nome || '',
      apelido: user.apelido || '',
      cpf: user.cpf?.replace(/\D/g, '') || '',
      senha: '', // não preenche senha
      role: user.role === 'ADMIN' ? 1 : 2,
    });

    setIsModalOpen(true);
  };


  const handleSaveUser = async () => {
    if (!editingUser) return;

    try {
      setSaving(true);

      const payload = { ...formData };

      // NÃO envia senha vazia
      if (!payload.senha || payload.senha.trim() === '') {
        delete payload.senha;
      }

      await apiClient.put('/users', payload);

      setIsModalOpen(false);
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar usuário');
    } finally {
      setSaving(false);
    }
  };



  const handleDelete = async (user) => {
    if (window.confirm(`Tem certeza que deseja excluir ${user.nome}?`)) {
      try {
        await apiClient.delete('/users', {
          data: { id: user.id }
        });
        // Atualizar lista localmente
        setUsers(users.filter(u => u.id !== user.id));
      } catch (err) {
        console.error('Erro ao excluir usuário:', err);
        alert('Erro ao excluir usuário. Tente novamente.');
      }
    }
  };

  const handleStatusToggle = async (user) => {
    try {
      // Supondo que sua API tenha um endpoint para atualizar status
      const newStatus = user.status === 'ativo' ? 'inativo' : 'ativo';
      await apiClient.patch(`/users/${user.id}/status`, { status: newStatus });

      // Atualizar localmente
      setUsers(users.map(u =>
        u.id === user.id ? { ...u, status: newStatus } : u
      ));
    } catch (err) {
      console.error('Erro ao alterar status:', err);
    }
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await apiClient.get('/users');

      const formatCPF = (cpf) => {
        if (!cpf) return '';
        const cleaned = cpf.replace(/\D/g, '');
        if (cleaned.length === 11) {
          return cleaned.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
        }
        return cpf;
      };

      const formatted = data.map(u => ({
        id: u.id,
        nome: u.nome || '',
        email: u.email || '',
        apelido: u.apelido || '',
        cpf: formatCPF(u.cpf),
        role: u.roles?.[0]?.role_name || u.role || 'USER',
        data_cadastro: u.created_at || u.data_cadastro,
        status: u.status || 'ativo'
      }));

      setUsers(formatted);
    } catch (err) {
      console.error('Erro ao carregar usuários:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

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
                onClick={window.location.href}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all shadow-lg hover:shadow-xl flex items-center"
              >
                <FaPlus className="mr-2" />
                Novo Usuário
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

        {/* Tabela de Usuários */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          {loading ? (
            <div className="flex justify-center items-center p-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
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
          )}
        </div>
      </main>

      {/* Modal para adicionar/editar usuário */}
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingUser(null);
          }}
          title="Editar Usuário"
          onSave={handleSaveUser}
          isLoading={saving}
        >
          <UserForm
            formData={formData}
            setFormData={setFormData}
          />
        </Modal>
      )}

    </div>
  );
}

export default Users;