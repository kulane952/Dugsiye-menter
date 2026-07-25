import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import Dashboard from './pages/Dashboard/Dashboard';

import ProdectedRoute from './components/auth/ProdectedRoute';
import AdminDashboard from './pages/Dashboard/AdminDashboard';

import AdminUsers from './pages/Dashboard/AdminUsers';
import AdminRoute from './components/auth/AdminProdectedRouter';



function App() {

  return (

    <Routes>

      <Route
        path='/login'
        element={<LoginPage />}
      />


      <Route
        path='/register'
        element={<RegisterPage />}
      />



      {/* User Dashboard */}
      <Route
        path='/dashboard'
        element={
          <ProdectedRoute>
            <Dashboard />
          </ProdectedRoute>
        }
      />



      {/* Admin Dashboard */}
      <Route
        path='/admin'
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />



      {/* Admin Users */}
      <Route
        path="/admin/users"
        element={
          <AdminRoute>
            <AdminUsers />
          </AdminRoute>
        }
      />



      <Route
        path='/'
        element={
          <Navigate to="/login" replace />
        }
      />


    </Routes>

  )
}

export default App;