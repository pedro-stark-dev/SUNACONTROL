// src/Components/Sidebar.jsx
import React, { useState } from 'react';
import { 
  FaHome, 
  FaUsers, 
  FaUserFriends, 
  FaFileInvoice, 
  FaBoxes, 
  FaShoppingCart, 
  FaRobot, 
  FaEllipsisH,
  FaSignOutAlt,
  FaCaretDown,
  FaCaretRight,
  FaBars,
  FaTimes,
  FaUserCircle
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../Contexts/hooks/AuthHook';

const Sidebar = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
    // Fecha todos os submenus quando recolher
    if (!isCollapsed) {
      setActiveSubmenu(null);
    }
  };

  const toggleSubmenu = (menuName) => {
    if (activeSubmenu === menuName) {
      setActiveSubmenu(null);
    } else {
      setActiveSubmenu(menuName);
    }
  };

  const menuItems = [
    {
      name: 'dashboard',
      label: 'Dashboard',
      icon: <FaHome />,
      link: '/admin/dashboard',
      submenu: false
    },
    {
      name: 'usuarios',
      label: 'Usuários',
      icon: <FaUsers />,
      submenu: true,
      items: [
        { label: 'Listar Usuários', link: '/admin/users' },
        { label: 'Novo Usuário', link: '/admin/users/new' }
      ]
    },
    {
      name: 'clientes',
      label: 'Clientes',
      icon: <FaUserFriends />,
      submenu: true,
      items: [
        { label: 'Listar Clientes', link: '/admin/clients' },
        { label: 'Novo Cliente', link: '/admin/clients/new' }
      ]
    },
    {
      name: 'receita',
      label: 'Receita',
      icon: <FaFileInvoice />,
      submenu: true,
      items: [
        { label: 'Listar Receitas', link: '/admin/recipes' },
        { label: 'Nova Receita', link: '/admin/recipes/new' }
      ]
    },
    {
      name: 'estoque',
      label: 'Estoque',
      icon: <FaBoxes />,
      submenu: true,
      items: [
        { label: 'Listar Produtos', link: '/admin/stock' },
        { label: 'Novo Produto', link: '/admin/stock/new' }
      ]
    },
    {
      name: 'vendas',
      label: 'Vendas',
      icon: <FaShoppingCart />,
      submenu: true,
      items: [
        { label: 'Listar Vendas', link: '/admin/sells' },
        { label: 'Nova Venda', link: '/admin/sells/new' }
      ]
    },
    {
      name: 'maquinas',
      label: 'Máquinas',
      icon: <FaRobot />,
      submenu: true,
      items: [
        { label: 'Listar Máquinas', link: '/admin/machines' },
        { label: 'Nova Máquina', link: '/admin/machines/new' }
      ]
    },
    {
      name: 'outros',
      label: 'Outros',
      icon: <FaEllipsisH />,
      submenu: true,
      items: [
        { label: 'Ficha de Extrusão', link: '/admin/extrusion' },
        { label: 'Ficha de Corte', link: '/admin/cutter' }
      ]
    }
  ];

  return (
    <div className={`relative transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      <div className={`min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col border-r border-gray-700 ${isCollapsed ? 'w-20' : 'w-64'} fixed left-0 top-0 z-50`}>
        
        {/* Botão de recolher/expandir */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-700">
          {!isCollapsed && (
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                <FaRobot className="text-white text-sm" />
              </div>
              <h1 className="text-xl font-bold">Admin Panel</h1>
            </div>
          )}
          <button
            onClick={toggleSidebar}
            className={`p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors ${isCollapsed ? 'mx-auto' : ''}`}
            aria-label={isCollapsed ? "Expandir sidebar" : "Recolher sidebar"}
          >
            {isCollapsed ? <FaBars /> : <FaTimes />}
          </button>
        </div>

        {/* Perfil do usuário */}
        <div className={`px-4 py-6 border-b border-gray-700 ${isCollapsed ? 'px-2' : ''}`}>
          <div className="flex items-center">
            <div className={`${isCollapsed ? 'mx-auto' : 'mr-3'}`}>
              <FaUserCircle className="text-3xl text-blue-400" />
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{user?.name || 'Administrador'}</h3>
                <p className="text-sm text-gray-400 truncate">admin@empresa.com</p>
              </div>
            )}
          </div>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto py-4 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-800">
          <div className="space-y-1 px-2">
            {menuItems.map((item) => (
              <div key={item.name}>
                {!item.submenu ? (
                  <Link
                    to={item.link}
                    className={`flex items-center p-3 rounded-lg hover:bg-gray-700/50 transition-colors group ${isCollapsed ? 'justify-center' : ''}`}
                  >
                    <div className={`text-gray-300 group-hover:text-blue-400 transition-colors ${isCollapsed ? '' : 'mr-3'}`}>
                      {item.icon}
                    </div>
                    {!isCollapsed && (
                      <span className="flex-1">{item.label}</span>
                    )}
                  </Link>
                ) : (
                  <div>
                    <button
                      onClick={() => toggleSubmenu(item.name)}
                      className={`w-full flex items-center p-3 rounded-lg hover:bg-gray-700/50 transition-colors group ${isCollapsed ? 'justify-center' : ''}`}
                    >
                      <div className={`text-gray-300 group-hover:text-blue-400 transition-colors ${isCollapsed ? '' : 'mr-3'}`}>
                        {item.icon}
                      </div>
                      {!isCollapsed && (
                        <>
                          <span className="flex-1 text-left">{item.label}</span>
                          <div className={`transition-transform duration-200 ${activeSubmenu === item.name ? 'rotate-180' : ''}`}>
                            <FaCaretDown />
                          </div>
                        </>
                      )}
                    </button>
                    
                    {/* Submenu */}
                    {!isCollapsed && activeSubmenu === item.name && (
                      <div className="ml-4 pl-3 border-l border-gray-700 mt-1 space-y-1">
                        {item.items.map((subItem, index) => (
                          <Link
                            key={index}
                            to={subItem.link}
                            className="flex items-center py-2 px-3 rounded-lg hover:bg-gray-700/30 transition-colors text-gray-300 hover:text-white text-sm"
                          >
                            <FaCaretRight className="mr-2 text-xs text-gray-500" />
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </nav>

        {/* Botão de Logout */}
        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className={`w-full flex items-center justify-center p-3 rounded-lg bg-gradient-to-r from-red-900/30 to-red-800/20 hover:from-red-800/40 hover:to-red-700/30 transition-all group border border-red-900/30 hover:border-red-700/50 ${isCollapsed ? '' : ''}`}
          >
            <FaSignOutAlt className={`text-red-400 group-hover:text-red-300 ${isCollapsed ? '' : 'mr-3'}`} />
            {!isCollapsed && <span className="font-medium">Sair da Conta</span>}
          </button>
        </div>
      </div>

      {/* Overlay para mobile (opcional) */}
      {isCollapsed && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={toggleSidebar}></div>
      )}
    </div>
  );
};

export default Sidebar;