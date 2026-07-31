import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from '../pages/Login';
import Dashboard from '../pages/DashBoard';
import Clientes from '../pages/Clientes';
import Kanban from '../pages/Kanban';
export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path='/clientes' element={<Clientes />}/>
        <Route path='/kanban' element={<Kanban />}/>
      </Routes>
    </BrowserRouter>
  );
}