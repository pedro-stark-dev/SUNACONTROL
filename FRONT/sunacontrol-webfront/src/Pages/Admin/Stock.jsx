import React, { useEffect, useState } from 'react';
import { FaCalendarAlt, FaBoxes, FaBox, FaTrash, FaEdit } from 'react-icons/fa';

import Sidebar from '../../Components/Sidebar/SIdebar'; // Corrigido: SIdebar -> Sidebar
import GlobalCard from '../../Components/Cards/GlobalCard';
import Table from '../../Components/Table/Table';
import Modal from '../../Components/Modal/Modal';
import apiClient from '../../Services/Api';

const Stock = () => {
  const [items, setItems] = useState([]);
  const [dayItems, setDayItems] = useState(0);
  const [weekItems, setWeekItems] = useState(0);
  const [monthItems, setMonthItems] = useState(0);
  const [loading, setLoading] = useState(true);

  // Modal de exclusão
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [selectedItemName, setSelectedItemName] = useState(''); // Adicionado para mostrar nome
  const [deleting, setDeleting] = useState(false);

  // Modal de edição
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [editFormData, setEditFormData] = useState({
    id: 0,
    nome: '',
    quantidade_kg: 0,
    tipo: '',
    descricao: '',
    entry_at: '',
  });
  const [savingEdit, setSavingEdit] = useState(false);

  const columns = [
    { key: 'nome', label: 'Nome', sortable: true },
    { 
      key: 'quantidade_kg', 
      label: 'Quantidade (kg)', 
      sortable: true,
      render: (value) => (
        <span className={`font-medium ${value < 10 ? 'text-red-600' : 'text-gray-700'}`}>
          {value} kg
        </span>
      )
    },
    { key: 'tipo', label: 'Tipo', sortable: true },
    {
      key: 'entry_at',
      label: 'Data de Entrada',
      sortable: true,
      render: (value) => (
        <div className="flex items-center">
          <FaCalendarAlt className="text-gray-400 mr-2" />
          {value ? new Date(value).toLocaleDateString('pt-BR') : 'N/A'}
        </div>
      ),
    },
  ];

  const fetchItems = async () => {
    try {
      setLoading(true);
      const { data } = await apiClient.get('/stock');
      
      // Verificar se data é array
      if (!Array.isArray(data)) {
        console.error('Dados recebidos não são um array:', data);
        setItems([]);
        return;
      }
      
      const formatted = data.map((item) => ({
        id: item.id,
        nome: item.nome || '',
        quantidade_kg: Number(item.quantidade) || Number(item.quantidade_kg) || 0, // Ajustado para quantidade
        tipo: item.tipo || '',
        descricao: item.descricao || '',
        entry_at: item.entry_at || item.created_at || new Date().toISOString().split('T')[0],
      }));
      
      setItems(formatted);
      updateCounts(formatted);
    } catch (err) {
      console.error('Erro ao buscar itens:', err);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const updateCounts = (list) => {
    if (!Array.isArray(list)) {
      setDayItems(0);
      setWeekItems(0);
      setMonthItems(0);
      return;
    }
    
    const now = new Date();
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    
    setDayItems(list.filter(i => i.entry_at && new Date(i.entry_at) >= oneDayAgo).length);
    setWeekItems(list.filter(i => i.entry_at && new Date(i.entry_at) >= oneWeekAgo).length);
    setMonthItems(list.filter(i => i.entry_at && new Date(i.entry_at) >= oneMonthAgo).length);
  };

  // --- Exclusão ---
  const confirmDelete = (item) => {
    // Validação simples: não permitir excluir se tiver muita quantidade
    if (item.quantidade_kg > 100) {
      alert('Não é possível excluir itens com mais de 100kg. Baixe a quantidade primeiro.');
      return;
    }
    
    setSelectedItemId(item.id);
    setSelectedItemName(item.nome);
    setModalOpen(true);
  };

  const handleDelete = async () => {
    if (!selectedItemId) return;

    try {
      setDeleting(true);
      await apiClient.delete(`/stock/${selectedItemId}`);
      
      // Atualiza localmente
      const newItems = items.filter(i => i.id !== selectedItemId);
      setItems(newItems);
      updateCounts(newItems);
      
      setModalOpen(false);
      setSelectedItemId(null);
      setSelectedItemName('');
    } catch (err) {
      console.error('Erro ao excluir:', err);
      alert(err.response?.data?.message || 'Erro ao excluir item');
    } finally {
      setDeleting(false);
    }
  };

  // --- Edição ---
  const handleEdit = (item) => {
    setEditingItem(item);
    setEditFormData({
      id: item.id,
      nome: item.nome || '',
      quantidade_kg: item.quantidade_kg || 0,
      tipo: item.tipo || '',
      descricao: item.descricao || '',
      entry_at: item.entry_at ? item.entry_at.split('T')[0] : new Date().toISOString().split('T')[0],
    });
    setEditModalOpen(true);
  };

  const handleSaveEdit = async () => {
    if (!editingItem) return;

    // Validações simples
    if (!editFormData.nome.trim()) {
      alert('Nome é obrigatório!');
      return;
    }
    
    if (editFormData.quantidade_kg < 0) {
      alert('Quantidade não pode ser negativa!');
      return;
    }

    try {
      setSavingEdit(true);
      const payload = { 
        id: editFormData.id,
        nome: editFormData.nome.trim(),
        quantidade_kg: Number(editFormData.quantidade_kg),
        tipo: editFormData.tipo.trim(),
        descricao: editFormData.descricao.trim(),
        entry_at: editFormData.entry_at
      };
      
      await apiClient.put(`/stock`, payload);

      // Atualiza localmente
      const updatedItems = items.map(i =>
        i.id === editingItem.id ? { ...i, ...payload } : i
      );
      setItems(updatedItems);
      updateCounts(updatedItems);
      
      setEditModalOpen(false);
      setEditingItem(null);
    } catch (err) {
      console.error('Erro ao editar item:', err);
      alert(err.response?.data?.message || 'Erro ao salvar alterações.');
    } finally {
      setSavingEdit(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8">
        {/* Cabeçalho */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                <FaBoxes className="mr-3 text-blue-600" />
                Gerenciamento de Estoque
              </h1>
              <p className="text-gray-600 mt-2">Gerencie o estoque do sistema.</p>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <GlobalCard 
              title="Total de Itens" 
              subtitle="Total em estoque" 
              value={items.length} 
              icon={FaBox} 
            />
            <GlobalCard 
              title="Entradas (24h)" 
              value={dayItems} 
              subtitle="Entradas no último dia" 
              icon={FaBox} 
            />
            <GlobalCard 
              title="Entradas (7 dias)" 
              value={weekItems} 
              subtitle="Entradas na última semana" 
              icon={FaBox} 
            />
            <GlobalCard 
              title="Entradas (30 dias)" 
              value={monthItems} 
              subtitle="Entradas no último mês" 
              icon={FaBox} 
            />
          </div>
        </div>

        {/* Tabela */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <Table
            title="Estoque"
            columns={columns}
            data={items}
            loading={loading}
            itemsPerPage={5}
            striped
            hoverable
            onView={(item) => console.log('Ver:', item.id)}
            onEdit={handleEdit}
            onDelete={(item) => confirmDelete(item)}
          />
        </div>
      </main>

      {/* Modal de Exclusão */}
      <Modal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedItemId(null);
          setSelectedItemName('');
        }}
        title="Confirmar Exclusão"
        saveText="Excluir"
        closeText="Cancelar"
        showSaveButton={true}
        showCloseButton={true}
        onSave={handleDelete}
        isLoading={deleting}
        danger={true}
      >
        <div className="text-center">
          <FaTrash className="text-red-500 text-3xl mx-auto mb-4" />
          <p className="text-lg font-semibold text-gray-900 mb-2">
            Excluir item do estoque?
          </p>
          <p className="text-gray-600 mb-4">
            Tem certeza que deseja excluir o item <strong>"{selectedItemName}"</strong>?
          </p>
          <p className="text-sm text-gray-500">
            Esta ação não pode ser desfeita.
          </p>
        </div>
      </Modal>

      {/* Modal de Edição */}
      <Modal
        isOpen={editModalOpen}
        onClose={() => {
          setEditModalOpen(false);
          setEditingItem(null);
        }}
        title="Editar Produto"
        saveText="Salvar"
        closeText="Cancelar"
        showSaveButton={true}
        showCloseButton={true}
        onSave={handleSaveEdit}
        isLoading={savingEdit}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nome *
            </label>
            <input
              type="text"
              value={editFormData.nome}
              onChange={(e) => setEditFormData({ ...editFormData, nome: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quantidade (kg) *
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={editFormData.quantidade_kg}
              onChange={(e) => setEditFormData({ ...editFormData, quantidade_kg: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tipo
            </label>
            <input
              type="text"
              value={editFormData.tipo}
              onChange={(e) => setEditFormData({ ...editFormData, tipo: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descrição
            </label>
            <textarea
              value={editFormData.descricao}
              onChange={(e) => setEditFormData({ ...editFormData, descricao: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              rows="3"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Data de Entrada
            </label>
            <input
              type="date"
              value={editFormData.entry_at}
              onChange={(e) => setEditFormData({ ...editFormData, entry_at: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Stock;