import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from '../pages/Login';
import Dashboard from '../pages/DashBoard';
import Clientes from '../pages/Clients';
import ClientCreate from '../pages/Clients/ClientCreate';
import Kanban from '../pages/Kanban';
export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path='/clientes' element={<Clientes />}/>
        <Route path='/clientes/novo' element={<ClientCreate />}/>
        <Route path='/clientes/:id/editar' element={<ClientCreate />}/>
        <Route path='/kanban' element={<Kanban />}/>
      </Routes>
    </BrowserRouter>
  );
}