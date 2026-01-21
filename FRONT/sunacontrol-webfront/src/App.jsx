import './App.css'
import { Routes,Route} from 'react-router-dom'
import Login from './Pages/Login/Login'
import ProtectedRouters from './Routes/ProtectedRoutes'
import Dashboard from './Pages/Admin/Dashboard'
import Users from './Pages/Admin/Users'
import Clients from './Pages/Admin/Clients'
import Recipe from './Pages/Admin/Recipe'
import Stock from './Pages/Admin/Stock'
import Seller from './Pages/Admin/Seller'
import Machines from './Pages/Admin/Machines'
import UsersNew from './Pages/Admin/UsersNew'
import StockNew from './Pages/Admin/StockNew'
function App() {
  

  return (
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/admin/dashboard' element={<ProtectedRouters><Dashboard/></ProtectedRouters>} />
      <Route path='/admin/users' element={<ProtectedRouters><Users/></ProtectedRouters>} />
      <Route path='/admin/users/new' element={<ProtectedRouters><UsersNew/></ProtectedRouters>} />
      <Route path='/admin/clients' element={<ProtectedRouters><Clients/></ProtectedRouters>} />
      <Route path='/admin/recipes' element={<ProtectedRouters><Recipe/></ProtectedRouters>} />
      <Route path='/admin/stock' element={<ProtectedRouters><Stock/></ProtectedRouters>} />
      <Route path='/admin/stock/new' element={<ProtectedRouters><StockNew/></ProtectedRouters>} />
      <Route path='/admin/sells' element={<ProtectedRouters><Seller/></ProtectedRouters>} />
      <Route path='/admin/machines' element={<ProtectedRouters><Machines/></ProtectedRouters>} />
    </Routes>
  )
}

export default App
