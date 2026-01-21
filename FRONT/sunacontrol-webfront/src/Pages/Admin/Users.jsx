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
  FaIdBadge,
  FaExclamationTriangle
} from 'react-icons/fa';
import Sidebar from '../../Components/Sidebar/SIdebar';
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
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [formData, setFormData] = useState({
    id: '',
    nome: '',
    apelido: '',
    cpf: '',
    senha: '',
    role: '2',
    email: '' // Adicionado email que estava faltando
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
      email: user.email || '', // Adicionado email
      apelido: user.apelido || '',
      cpf: user.cpf?.replace(/\D/g, '') || '',
      senha: '', // não preenche senha
      role: user.role === 'ADMIN' ? '1' : user.role === 'GERENTE' ? '3' : '2', // Convertido para string
    });

    setIsModalOpen(true);
  };

  const confirmDelete = (user) => {
    // Validação simples: não permitir excluir se for admin
    if (user.role === 'ADMIN') {
      const adminCount = users.filter(u => u.role === 'ADMIN' && u.status === 'ativo').length;
      if (adminCount <= 1) {
        alert('Não é possível excluir o único administrador ativo!');
        return;
      }
    }
    
    setUserToDelete(user);
    setIsDeleteModalOpen(true);
  };

  const handleSaveUser = async () => {
    if (!editingUser) return;

    // Validação simples dos campos obrigatórios
    if (!formData.nome.trim()) {
      alert('Nome é obrigatório!');
      return;
    }

    if (!formData.email.trim()) {
      alert('Email é obrigatório!');
      return;
    }

    if (!formData.cpf || formData.cpf.length !== 11) {
      alert('CPF inválido! Deve ter 11 dígitos.');
      return;
    }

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
      alert('Usuário atualizado com sucesso!');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Erro ao salvar usuário');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteUser = async () => {
    if (!userToDelete) return;

    try {
      setDeleting(true);
      await apiClient.delete('/users', { data: { id: userToDelete.id } });

      // Atualiza a lista localmente
      setUsers(users.filter(u => u.id !== userToDelete.id));
      setIsDeleteModalOpen(false);
      setUserToDelete(null);
      alert('Usuário excluído com sucesso!');
    } catch (err) {
      console.error('Erro ao excluir usuário:', err);
      alert(err.response?.data?.message || 'Erro ao excluir usuário. Tente novamente.');
    } finally {
      setDeleting(false);
    }
  };

  const handleStatusToggle = async (user) => {
    // Validação simples: não permitir inativar o único admin ativo
    if (user.role === 'ADMIN' && user.status === 'ativo') {
      const activeAdmins = users.filter(u => u.role === 'ADMIN' && u.status === 'ativo').length;
      if (activeAdmins <= 1) {
        alert('Não é possível inativar o único administrador ativo!');
        return;
      }
    }

    try {
      const newStatus = user.status === 'ativo' ? 'inativo' : 'ativo';
      await apiClient.patch(`/users/${user.id}/status`, { status: newStatus });

      // Atualizar localmente
      setUsers(users.map(u =>
        u.id === user.id ? { ...u, status: newStatus } : u
      ));
      alert(`Status alterado para ${newStatus === 'ativo' ? 'ativo' : 'inativo'}!`);
    } catch (err) {
      console.error('Erro ao alterar status:', err);
      alert('Erro ao alterar status');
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
      alert('Erro ao carregar usuários');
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
                onClick={() => window.location.href = '/users/new'} // Corrigido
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
              onDelete={confirmDelete} // Alterado para confirmDelete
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
                  onClick: (user) => confirmDelete(user),
                  color: 'text-red-600 hover:bg-red-100'
                }
              ]}
            />
          )}
        </div>
      </main>

      {/* Modal para editar usuário */}
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingUser(null);
            setFormData({
              id: '',
              nome: '',
              email: '',
              apelido: '',
              cpf: '',
              senha: '',
              role: '2'
            });
          }}
          title="Editar Usuário"
          onSave={handleSaveUser}
          isLoading={saving}
          saveText="Salvar"
          closeText="Cancelar"
        >
          <UserForm
            formData={formData}
            setFormData={setFormData}
          />
        </Modal>
      )}

      {/* Modal de exclusão */}
      {isDeleteModalOpen && (
        <Modal
          isOpen={isDeleteModalOpen}
          onClose={() => {
            setIsDeleteModalOpen(false);
            setUserToDelete(null);
          }}
          title="Confirmar Exclusão"
          saveText="Excluir"
          closeText="Cancelar"
          showCloseButton={true}
          showSaveButton={true}
          onSave={handleDeleteUser}
          isLoading={deleting}
          danger={true} // Adicionado estilo de perigo
        >
          <div className="text-center">
            <FaExclamationTriangle className="text-red-500 text-4xl mx-auto mb-4" />
            <p className="text-lg font-semibold text-gray-900 mb-2">
              Tem certeza que deseja excluir este usuário?
            </p>
            <p className="text-gray-600 mb-4">
              Você está prestes a excluir o usuário <strong>{userToDelete?.nome}</strong>.
            </p>
            {userToDelete?.role === 'ADMIN' && (
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 mb-4">
                <p className="text-sm text-yellow-700">
                  <strong>Atenção:</strong> Este usuário é um administrador.
                </p>
              </div>
            )}
            <p className="text-sm text-gray-500">
              Esta ação não pode ser desfeita.
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Users;