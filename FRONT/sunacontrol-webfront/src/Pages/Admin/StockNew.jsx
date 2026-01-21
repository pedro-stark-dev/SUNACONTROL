import React, { useEffect, useState } from 'react'
import Sidebar from '../../Components/Sidebar/SIdebar'
import CreationCard from '../../Components/Cards/CreationCard'
import GlobalCard from '../../Components/Cards/GlobalCard'
import { FaUsers, FaUpload, FaCheckCircle, FaExclamationTriangle, FaBox, FaPlus } from 'react-icons/fa'
import apiClient from '../../Services/Api'

const StockNew = () => {
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState(null)

    const [items, setItems] = useState([])
    const [dayItems, setDayItems] = useState(0)
    const [weekItems, setWeekItems] = useState(0)
    const [monthItems, setMonthItems] = useState(0)

    // Data automática
    const [useAutoDate, setUseAutoDate] = useState(true)
    const [entryDate, setEntryDate] = useState(new Date().toISOString().split('T')[0])

    // Tipos predefinidos
    const tipoOptions = ['Produtos', 'Material', 'Sobras', 'Bobinas']

    // Função para buscar itens do estoque
    const fetchItems = async () => {
        try {
            const { data } = await apiClient.get('/stock')
            if (!Array.isArray(data)) return

            const formatted = data.map(item => ({
                id: item.id,
                nome: item.nome || '',
                quantidade_kg: Number(item.quantidade) || Number(item.quantidade_kg) || 0,
                tipo: item.tipo || '',
                descricao: item.descricao || '',
                entry_at: item.entry_at || item.created_at || new Date().toISOString().split('T')[0],
            }))

            setItems(formatted)
            updateCounts(formatted)
        } catch (err) {
            console.error('Erro ao buscar itens:', err)
        }
    }

    const updateCounts = (list) => {
        const now = new Date()
        const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000)
        const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

        setDayItems(list.filter(i => i.entry_at && new Date(i.entry_at) >= oneDayAgo).length)
        setWeekItems(list.filter(i => i.entry_at && new Date(i.entry_at) >= oneWeekAgo).length)
        setMonthItems(list.filter(i => i.entry_at && new Date(i.entry_at) >= oneMonthAgo).length)
    }

    useEffect(() => {
        fetchItems()
    }, [])

    const handleSubmit = async (formData) => {
        setLoading(true)
        setSuccess(false)
        setError(null)

        try {
            // Validações simples
            if (!formData.nome.trim()) {
                throw new Error('Nome do produto é obrigatório')
            }

            if (!formData.tipo.trim()) {
                throw new Error('Tipo é obrigatório')
            }

            if (!formData.quantidade_kg || Number(formData.quantidade_kg) <= 0) {
                throw new Error('Quantidade deve ser maior que zero')
            }

            const payload = {
                nome: formData.nome.trim(),
                quantidade_kg: Number(formData.quantidade_kg),
                tipo: formData.tipo,
                descricao: formData.descricao?.trim() || '',
                entry_at: useAutoDate ? new Date().toISOString().split('T')[0] : entryDate,
            }

            await apiClient.post('/stock', payload)

            setSuccess(true)
            setError(null)
            setTimeout(() => {
                setSuccess(false)
            }, 3000)
            await fetchItems() // Atualiza os cards e lista
        } catch (err) {
            console.error('Erro ao criar produto:', err)
            setError(err.response?.data?.message || err.message || 'Erro ao criar produto')
            setSuccess(false)
        } finally {
            setLoading(false)
        }
    }

    const fields = [
        {
            name: "nome",
            label: "Nome do Produto *",
            type: "text",
            placeholder: "Ex: Açúcar Refinado",
            required: true
        },
        {
            name: "quantidade_kg",
            label: "Quantidade (kg) *",
            type: "number",
            placeholder: "Ex: 100.5",
            required: true,
            min: 0.01,
            step: 0.01
        },
        {
            name: "tipo",
            label: "Tipo *",
            type: "select",
            options: tipoOptions,
            required: true
        },
        {
            name: "descricao",
            label: "Descrição",
            type: "textarea",
            placeholder: "Descrição do produto (opcional)",
            required: false
        },
    ]

    return (
        <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <Sidebar />

            <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
                {/* Cabeçalho */}
                <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center mb-4 md:mb-0">
                        <div className="p-3 bg-blue-100 rounded-xl mr-4">
                            <FaBox className="text-2xl text-blue-600" />
                        </div>
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                                Adição de Produtos
                            </h1>
                            <p className="text-gray-600 mt-1">Adicione novos produtos ao sistema.</p>
                        </div>
                    </div>

                    <button
                        className="px-5 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 flex items-center shadow-sm hover:shadow-md"
                        onClick={() => window.location.href = '/stock/import'} // Adicionado onClick
                    >
                        <FaUpload className="mr-2" />
                        Importar CSV
                    </button>
                </div>

                {/* Cards de estatísticas */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <GlobalCard title="Total de Itens" subtitle="Total em estoque" value={items.length} icon={FaBox} />
                    <GlobalCard title="Entradas (24h)" value={dayItems} subtitle="Últimas 24h" icon={FaBox} />
                    <GlobalCard title="Entradas (7 dias)" value={weekItems} subtitle="Últimos 7 dias" icon={FaBox} />
                    <GlobalCard title="Entradas (30 dias)" value={monthItems} subtitle="Últimos 30 dias" icon={FaBox} />
                </div>

                {/* Mensagens de sucesso/erro */}
                {success && (
                    <div className="mb-4 bg-green-50 border border-green-200 rounded-lg p-4 animate-fade-in">
                        <div className="flex items-center">
                            <FaCheckCircle className="text-green-500 mr-3 text-xl" />
                            <div>
                                <p className="font-medium text-green-800">Produto criado com sucesso!</p>
                                <p className="text-green-600 text-sm">O item foi adicionado ao estoque.</p>
                            </div>
                        </div>
                    </div>
                )}

                {error && (
                    <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-4 animate-fade-in">
                        <div className="flex items-center">
                            <FaExclamationTriangle className="text-red-500 mr-3 text-xl" />
                            <div>
                                <p className="font-medium text-red-800">Erro ao criar produto</p>
                                <p className="text-red-600 text-sm">{error}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Formulário de criação */}
                <div className="flex justify-center">
                    <div className="w-full max-w-4xl">
                        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200 flex flex-col items-center">
                            <div className="text-center mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                    Cadastro de Novo Produto
                                </h2>
                                <p className="text-gray-600">
                                    Preencha os dados abaixo para adicionar um novo produto ao sistema.
                                </p>
                            </div>

                            <CreationCard
                                title=""
                                fields={fields}
                                onSubmit={handleSubmit}
                                submitText={loading ? "Criando..." : "Criar Produto"}
                                submitIcon={FaPlus} // Alterado para FaPlus (mais apropriado)
                                disabled={loading}
                                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                                resetAfterSubmit={success} // Opcional: limpar formulário após sucesso
                            />

                            {/* Campo de Data */}
                            <div className="mt-6 w-full max-w-sm mx-auto">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Data de Entrada
                                </label>
                                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                                    <label className="inline-flex items-center space-x-2 mb-2 sm:mb-0">
                                        <input
                                            type="checkbox"
                                            checked={useAutoDate}
                                            onChange={(e) => setUseAutoDate(e.target.checked)}
                                            className="form-checkbox h-5 w-5 text-blue-600"
                                        />
                                        <span className="text-gray-700">Usar data atual</span>
                                    </label>

                                    {!useAutoDate && (
                                        <div className="flex-1">
                                            <input
                                                type="date"
                                                value={entryDate}
                                                onChange={(e) => setEntryDate(e.target.value)}
                                                max={new Date().toISOString().split('T')[0]} // Não permitir data futura
                                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                            />
                                            <p className="text-xs text-gray-500 mt-1">
                                                Data de entrada do produto no estoque
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                                    <FaExclamationTriangle className="mr-2 text-yellow-500" />
                                    Informações importantes
                                </h3>
                                <ul className="space-y-2 text-sm text-gray-600">
                                    <li className="flex items-start">
                                        <span className="text-blue-500 mr-2">•</span>
                                        Campos marcados com * são obrigatórios
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-blue-500 mr-2">•</span>
                                        A quantidade deve ser em quilogramas (kg)
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-blue-500 mr-2">•</span>
                                        O produto será registrado no estoque do sistema
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default StockNew 