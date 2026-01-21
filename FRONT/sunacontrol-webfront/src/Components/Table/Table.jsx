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
  compact = false,
  customActions = []
}) => {
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageItemsPerPage, setPageItemsPerPage] = useState(itemsPerPage);

  // Resetar página quando searchTerm ou pageItemsPerPage mudar
  // Movido para fora do JSX condicional
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, pageItemsPerPage]);

  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center">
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
    
    if (aValue == null && bValue == null) return 0;
    if (aValue == null) return sortDirection === 'asc' ? -1 : 1;
    if (bValue == null) return sortDirection === 'asc' ? 1 : -1;
    
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      const aLower = aValue.toLowerCase();
      const bLower = bValue.toLowerCase();
      if (aLower < bLower) return sortDirection === 'asc' ? -1 : 1;
      if (aLower > bLower) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    }
    
    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  // Filtro de busca
  const filteredData = sortedData.filter(row => {
    if (!searchTerm.trim()) return true;
    
    const searchLower = searchTerm.toLowerCase();
    
    return columns.some(col => {
      if (!col.searchable && col.searchable !== undefined) return false;
      
      const value = row[col.key];
      if (value == null) return false;
      
      return value.toString().toLowerCase().includes(searchLower);
    });
  });

  // Paginação
  const totalPages = Math.ceil(filteredData.length / pageItemsPerPage);
  const startIndex = (currentPage - 1) * pageItemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + pageItemsPerPage);

  // Manipulação de ordenação
  const handleSort = (key) => {
    if (sortColumn === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(key);
      setSortDirection('asc');
    }
    setCurrentPage(1);
  };

  // Mudança de items por página
  const handleItemsPerPageChange = (value) => {
    setPageItemsPerPage(Number(value));
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
      {/* Cabeçalho da tabela com ações */}
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
            <p className="text-sm text-gray-600 mt-1">
              {filteredData.length} registros encontrados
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
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors w-full sm:w-64"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tabela */}
      <div className="overflow-x-auto">
        <table className={`w-full ${compact ? 'text-sm' : 'text-base'}`}>
          <thead className="bg-gray-50">
            <tr>
              {columns.map(col => (
                <th 
                  key={col.key} 
                  className={`px-4 py-3 text-left font-semibold text-gray-700 uppercase tracking-wider ${
                    col.sortable ? 'cursor-pointer hover:bg-gray-100 transition-colors' : ''
                  }`}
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
              
              {(onEdit || onDelete || onView || customActions.length > 0) && (
                <th className="px-4 py-3 text-left font-semibold text-gray-700 uppercase tracking-wider">
                  Ações
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {paginatedData.map((row, index) => (
              <tr 
                key={row.id || index}
                className={`
                  ${striped && index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
                  ${hoverable ? 'hover:bg-blue-50' : ''}
                  transition-colors duration-150
                `}
              >
                {columns.map(col => (
                  <td 
                    key={`${row.id || index}-${col.key}`}
                    className={`px-4 py-3 ${col.truncate ? 'truncate max-w-xs' : ''}`}
                  >
                    {col.render ? col.render(row[col.key], row) : row[col.key] || '-'}
                  </td>
                ))}
                
                {(onEdit || onDelete || onView || customActions.length > 0) && (
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center space-x-1">
        
                      {onEdit && (
                        <button
                          onClick={() => onEdit(row)}
                          className="p-1.5 text-green-600 hover:bg-green-100 rounded transition-colors"
                          title="Editar"
                        >
                          <FaEdit />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(row)}
                          className="p-1.5 text-red-600 hover:bg-red-100 rounded transition-colors"
                          title="Excluir"
                        >
                          <FaTrash />
                        </button>
                      )}
                      {customActions.map((action, actionIndex) => (
                        <button
                          key={actionIndex}
                          onClick={() => action.onClick(row)}
                          className={`p-1.5 rounded transition-colors ${action.color || 'text-gray-600 hover:bg-gray-100'}`}
                          title={action.label}
                        >
                          {action.icon}
                        </button>
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Rodapé com paginação e informações */}
      <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-sm text-gray-600">
            Mostrando {startIndex + 1} a {Math.min(startIndex + pageItemsPerPage, filteredData.length)} de {filteredData.length} registros
          </div>
          
          {/* Paginação */}
          {totalPages > 1 && (
            <div className="flex items-center space-x-1">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-2 py-1 text-sm rounded border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors"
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
                    className={`w-8 h-8 text-sm rounded transition-colors ${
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
                className="px-2 py-1 text-sm rounded border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors"
              >
                Próxima
              </button>
            </div>
          )}
          
          {/* Seletor de itens por página */}
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-gray-600">Por página:</span>
            <select
              value={pageItemsPerPage}
              onChange={(e) => handleItemsPerPageChange(e.target.value)}
              className="border border-gray-300 rounded px-2 py-1 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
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

export default Table;