import React, { useState } from 'react';
import { FaSort, FaSortUp, FaSortDown, FaSearch, FaFilter, FaEdit, FaTrash, FaEye } from 'react-icons/fa';

const Table = ({ 
  columns = [], 
  data = [], 
  title = "Tabela de Dados",
  onEdit = null,
  onDelete = null,
  onView = null,
  itemsPerPage = 10,
  showActions = false,
  striped = true,
  hoverable = true,
  compact = false
}) => {
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState([]);
  const [setItemsPerPage] = useState(10);

  if (data.length === 0) {
    return (
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-200 flex items-center justify-center">
          <FaSearch className="text-gray-400 text-2xl" />
        </div>
        <h3 className="text-gray-600 font-medium text-lg mb-2">Nenhum registro encontrado</h3>
        <p className="text-gray-500">Não há dados disponíveis para exibição.</p>
      </div>
    );
  }

  // Função de ordenação
  const sortedData = [...data].sort((a, b) => {
    if (!sortColumn) return 0;
    
    const aValue = a[sortColumn];
    const bValue = b[sortColumn];
    
    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  // Filtro de busca
  const filteredData = sortedData.filter(row => {
    if (!searchTerm) return true;
    
    return columns.some(col => {
      const value = row[col.key]?.toString().toLowerCase() || '';
      return value.includes(searchTerm.toLowerCase());
    });
  });

  // Paginação
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  // Manipulação de ordenação
  const handleSort = (key) => {
    if (sortColumn === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(key);
      setSortDirection('asc');
    }
  };

  // Seleção de linha
  const toggleRowSelection = (index) => {
    const actualIndex = startIndex + index;
    if (selectedRows.includes(actualIndex)) {
      setSelectedRows(selectedRows.filter(i => i !== actualIndex));
    } else {
      setSelectedRows([...selectedRows, actualIndex]);
    }
  };

  // Seleção de todas as linhas
  const toggleSelectAll = () => {
    if (selectedRows.length === paginatedData.length) {
      setSelectedRows([]);
    } else {
      const allIndices = paginatedData.map((_, index) => startIndex + index);
      setSelectedRows(allIndices);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
      {/* Cabeçalho da tabela com ações */}
      <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
            <p className="text-sm text-gray-600 mt-1">
              {filteredData.length} registros encontrados
              {selectedRows.length > 0 && ` • ${selectedRows.length} selecionados`}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Barra de busca */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors w-full"
              />
            </div>
            
            {/* Botões de ação */}
            {selectedRows.length > 0 && (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">
                  {selectedRows.length} selecionados
                </span>
                <button className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium">
                  <FaTrash className="inline mr-1" /> Excluir
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabela */}
      <div className="overflow-x-auto">
        <table className={`w-full ${compact ? 'text-sm' : 'text-base'}`}>
          <thead className="bg-gray-50">
            <tr>
              {showActions && (
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedRows.length === paginatedData.length && paginatedData.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                </th>
              )}
              
              {columns.map(col => (
                <th 
                  key={col.key} 
                  className={`px-6 py-3 text-left font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors ${col.sortable ? '' : 'pointer-events-none'}`}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <div className="flex items-center">
                    {col.label}
                    {col.sortable && (
                      <span className="ml-2">
                        {sortColumn === col.key ? (
                          sortDirection === 'asc' ? (
                            <FaSortUp className="text-blue-600" />
                          ) : (
                            <FaSortDown className="text-blue-600" />
                          )
                        ) : (
                          <FaSort className="text-gray-400" />
                        )}
                      </span>
                    )}
                  </div>
                </th>
              ))}
              
              {(onEdit || onDelete || onView) && (
                <th className="px-6 py-3 text-left font-semibold text-gray-700 uppercase tracking-wider">
                  Ações
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {paginatedData.map((row, index) => (
              <tr 
                key={index} 
                className={`
                  ${striped && index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
                  ${hoverable ? 'hover:bg-blue-50' : ''}
                  ${selectedRows.includes(startIndex + index) ? 'bg-blue-100' : ''}
                  transition-colors duration-150
                `}
              >
                {showActions && (
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(startIndex + index)}
                      onChange={() => toggleRowSelection(index)}
                      className="rounded text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                )}
                
                {columns.map(col => (
                  <td 
                    key={col.key} 
                    className={`px-6 py-4 ${col.truncate ? 'truncate max-w-xs' : ''}`}
                  >
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
                
                {(onEdit || onDelete || onView) && (
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {onView && (
                        <button
                          onClick={() => onView(row)}
                          className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                          title="Visualizar"
                        >
                          <FaEye />
                        </button>
                      )}
                      {onEdit && (
                        <button
                          onClick={() => onEdit(row)}
                          className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <FaEdit />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(row)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                          title="Excluir"
                        >
                          <FaTrash />
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Rodapé com paginação e informações */}
      <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-600">
            Mostrando {startIndex + 1} a {Math.min(startIndex + itemsPerPage, filteredData.length)} de {filteredData.length} registros
          </div>
          
          {/* Paginação */}
          {totalPages > 1 && (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors"
              >
                Anterior
              </button>
              
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-10 h-10 rounded-lg transition-colors ${
                      currentPage === pageNum
                        ? 'bg-blue-600 text-white'
                        : 'border border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors"
              >
                Próxima
              </button>
            </div>
          )}
          
          {/* Seletor de itens por página */}
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-gray-600">Itens por página:</span>
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded-lg px-3 py-1 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

// Propriedades padrão para exemplos de uso
Table.defaultProps = {
  columns: [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'name', label: 'Nome', sortable: true },
    { key: 'email', label: 'E-mail', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'date', label: 'Data', sortable: true }
  ],
  data: [],
  itemsPerPage: 10,
  showActions: true,
  striped: true,
  hoverable: true,
  bordered: true,
  compact: false
};

export default Table;