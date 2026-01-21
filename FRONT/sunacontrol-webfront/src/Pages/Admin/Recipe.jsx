import React, { useEffect, useState } from 'react';
import { FaCalendarAlt, FaFileInvoice, FaDownload, FaPlus, FaExclamationTriangle } from 'react-icons/fa';

import Sidebar from '../../Components/Sidebar/SIdebar'; // Corrigido: SIdebar -> Sidebar
import GlobalCard from '../../Components/Cards/GlobalCard';
import Table from '../../Components/Table/Table';
import Modal from '../../Components/Modal/Modal';
import apiClient from '../../Services/Api';

const Recipe = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchRecipes = async () => {
    try {
      setLoading(true);
      const { data } = await apiClient.get('/recipes');

      const formatted = data.map((recipe) => ({
        id: recipe.id,
        name: recipe.recipe_name || 'Sem nome',
        status: recipe.is_using === 1 ? 'ativa' : recipe.is_using === true ? 'ativa' : 'inativa', // Corrigido
        created_at: recipe.created_at,
        updated_at: recipe.items?.[recipe.items.length - 1]?.item?.updated_at || recipe.created_at,
        items: recipe.items?.map((i) => ({
          id: i.item?.id || i.id,
          nome: i.item?.nome || i.nome || 'Sem nome',
          quantidade: Number(i.item?.quantidade || i.quantidade || 0),
          tipo: i.item?.tipo || i.tipo || '',
          descricao: i.item?.descricao || i.descricao || '',
          entry_at: i.item?.entry_at || i.entry_at,
          percentual: Number(i.percentual || 0),
        })) || [],
      }));

      setRecipes(formatted);
    } catch (err) {
      console.error('Erro ao buscar receitas:', err);
      alert('Erro ao carregar receitas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  /** --- MODAIS --- */

  const openEditModal = (recipe) => {
    setSelectedRecipe({
      ...recipe,
      items: recipe.items?.map((i) => ({ ...i })) || [], // Verificação de null
    });
    setEditModalOpen(true);
  };

  const handleEditChange = (idx, field, value) => {
    if (!selectedRecipe) return;

    setSelectedRecipe((prev) => {
      if (!prev.items) return prev;
      const updatedItems = [...prev.items];
      updatedItems[idx] = { ...updatedItems[idx], [field]: value };
      return { ...prev, items: updatedItems };
    });
  };

  const handleRecipeNameChange = (name) => {
    setSelectedRecipe((prev) => ({ ...prev, name }));
  };

  const handleSaveRecipe = async () => {
    if (!selectedRecipe) return;

    // Validação simples
    if (!selectedRecipe.name?.trim()) {
      alert('Nome da receita é obrigatório!');
      return;
    }

    // Verificar se soma dos percentuais é 100%
    const totalPercent = selectedRecipe.items?.reduce((sum, item) => sum + (Number(item.percentual) || 0), 0) || 0;
    if (Math.abs(totalPercent - 100) > 0.01) { // Permite pequena margem de erro
      alert(`A soma dos percentuais deve ser 100%. Atual: ${totalPercent.toFixed(1)}%`);
      return;
    }
    try {
      setSaving(true);

      const payload = {
        id: selectedRecipe.id,
        recipe_name: selectedRecipe.name,
        is_using: selectedRecipe.is_using,
        items: selectedRecipe.items.map((i) => ({
          item_id: i.id,
          item_name: i.nome,
          percentual: i.percentual,
        })),
      };

      await apiClient.put(`/recipes/`, payload);

      setEditModalOpen(false);
      setSelectedRecipe(null);
      fetchRecipes();
    } catch (err) {
      console.error('Erro ao salvar receita:', err);
      alert('Erro ao salvar receita');
    } finally {
      setSaving(false);
    }
  };


  const openDeleteModal = (recipe) => {
    setSelectedRecipe(recipe);
    setDeleteModalOpen(true);
  };

  const handleDeleteRecipe = async () => {
    if (!selectedRecipe) return;

    // Validação simples: não permitir excluir receitas ativas
    if (selectedRecipe.status === 'ativa') {
      alert('Não é possível excluir uma receita ativa. Desative-a primeiro.');
      setDeleteModalOpen(false);
      return;
    }

    try {
      setDeleting(true);
      await apiClient.delete(`/recipes/${selectedRecipe.id}`);
      setDeleteModalOpen(false);
      setSelectedRecipe(null);
      fetchRecipes();
      alert('Receita excluída com sucesso!');
    } catch (err) {
      console.error('Erro ao apagar receita:', err);
      alert(err.response?.data?.message || 'Erro ao apagar receita');
    } finally {
      setDeleting(false);
    }
  };

  /** --- COLUNAS DA TABELA --- */
  const columns = [
    {
      key: 'name',
      label: 'Nome da Receita',
      sortable: true,
    },
    {
      key: 'created_at',
      label: 'Data de Cadastro',
      sortable: true,
      render: (value) => (
        <div className="flex items-center">
          <FaCalendarAlt className="text-gray-400 mr-2" />
          {value ? new Date(value).toLocaleDateString('pt-BR') : 'N/A'}
        </div>
      ),
    },
    {
      key: 'updated_at',
      label: 'Última Atualização',
      sortable: true,
      render: (value) => (
        <div className="flex items-center">
          <FaCalendarAlt className="text-gray-400 mr-2" />
          {value ? new Date(value).toLocaleDateString('pt-BR') : 'N/A'}
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => (
        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${value === 'ativa' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}
        >
          {value === 'ativa' ? 'Ativa' : 'Inativa'}
        </span>
      ),
    },
    {
      key: 'items',
      label: 'Ingredientes',
      render: (items) => (
        <div className="text-sm text-gray-600">
          {items?.length > 0 ? (
            <ul className="list-disc ml-5 space-y-1">
              {(items.slice(0, 3)).map((i) => (
                <li key={i.id} className="truncate">
                  {i.nome} - {i.percentual || 0}%
                </li>
              ))}
              {items.length > 3 && (
                <li className="text-gray-400">
                  +{items.length - 3} ingrediente(s)
                </li>
              )}
            </ul>
          ) : (
            <span className="text-gray-400">Nenhum ingrediente</span>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8">
        {/* Cabeçalho */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                <FaFileInvoice className="mr-3 text-blue-600" />
                Gerenciamento de Receitas
              </h1>
              <p className="text-gray-600 mt-2">Gerencie as receitas do sistema.</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center">
                <FaDownload className="mr-2" />
                Exportar
              </button>
              <button
                onClick={() => window.location.href = '/recipes/new'}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all shadow-lg hover:shadow-xl flex items-center"
              >
                <FaPlus className="mr-2" />
                Nova Receita
              </button>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <GlobalCard
              title="Total de Receitas"
              value={recipes.length}
              icon={FaFileInvoice}
              subtitle="Cadastradas"
            />
            <GlobalCard
              title="Receitas Ativas"
              value={recipes.filter(r => r.status === 'ativa').length}
              icon={FaFileInvoice}
              subtitle="Em uso"
            />
            <GlobalCard
              title="Receitas Inativas"
              value={recipes.filter(r => r.status === 'inativa').length}
              icon={FaFileInvoice}
              subtitle="Desativadas"
            />
            <GlobalCard
              title="Ingredientes Ativos"
              value={recipes.reduce((acc, r) =>
                r.status === 'ativa' ? acc + (r.items?.length || 0) : acc, 0)}
              icon={FaFileInvoice}
              subtitle="Em receitas ativas"
            />
          </div>
        </div>

        {/* Tabela */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <Table
            title="Receitas"
            columns={columns}
            data={recipes}
            loading={loading}
            itemsPerPage={5}
            striped
            hoverable
            onView={(recipe) => console.log('Ver receita:', recipe)}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
          />
        </div>
      </main>

      {/* Modal de edição */}
      {editModalOpen && selectedRecipe && (
        <Modal
          isOpen={editModalOpen}
          onClose={() => {
            setEditModalOpen(false);
            setSelectedRecipe(null);
          }}
          title={`Editar Receita`}
          onSave={handleSaveRecipe}
          isLoading={saving}
          saveText="Salvar"
          closeText="Cancelar"
          showSaveButton={true}
          showCloseButton={true}
          size="lg"
        >
          <div className="space-y-4">
            {/* Nome da Receita */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nome da Receita *
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                value={selectedRecipe.name || ''}
                onChange={(e) => handleRecipeNameChange(e.target.value)}
                required
              />
            </div>

            {/* Status */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="is_using"
                checked={selectedRecipe.status === 'ativa'}
                onChange={(e) =>
                  setSelectedRecipe((prev) => ({
                    ...prev,
                    status: e.target.checked ? 'ativa' : 'inativa'
                  }))
                }
                className="rounded border-gray-300"
              />
              <label htmlFor="is_using" className="text-sm text-gray-700">
                Receita Ativa
              </label>
            </div>

            {/* Ingredientes e Percentuais */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ingredientes e Percentuais (%)
              </label>
              <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                {selectedRecipe.items?.map((i, idx) => (
                  <div key={i.id || idx} className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                    <div className="flex-1">
                      <p className="font-medium">{i.nome || 'Ingrediente sem nome'}</p>
                      <p className="text-sm text-gray-500">Quantidade: {i.quantidade || 0} kg</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        className="w-20 border border-gray-300 rounded px-2 py-1 text-center"
                        value={i.percentual || 0}
                        min={0}
                        max={100}
                        step={0.1}
                        onChange={(e) =>
                          handleEditChange(idx, 'percentual', Number(e.target.value))
                        }
                      />
                      <span className="text-gray-600">%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Modal de exclusão */}
      {deleteModalOpen && selectedRecipe && (
        <Modal
          isOpen={deleteModalOpen}
          onClose={() => {
            setDeleteModalOpen(false);
            setSelectedRecipe(null);
          }}
          title="Confirmar Exclusão"
          saveText="Excluir"
          closeText="Cancelar"
          onSave={handleDeleteRecipe}
          isLoading={deleting}
          danger={true}
        >
          <div className="text-center">
            <FaExclamationTriangle className="text-red-500 text-3xl mx-auto mb-4" />
            <p className="text-lg font-semibold text-gray-900 mb-2">
              Excluir receita?
            </p>
            <p className="text-gray-600 mb-4">
              Tem certeza que deseja excluir a receita <strong>"{selectedRecipe.name}"</strong>?
            </p>
            {selectedRecipe.status === 'ativa' && (
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 mb-4">
                <p className="text-sm text-yellow-700">
                  <strong>Atenção:</strong> Esta receita está ativa.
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
};

export default Recipe;