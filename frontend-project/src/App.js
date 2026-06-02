import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import Suppliers from './pages/Suppliers';
import Shipments from './pages/Shipments';
import Deliveries from './pages/Deliveries';
import Reports from './pages/Reports';

export default function App(){
  const [user,setUser]=useState(localStorage.getItem('user'));
  const logout=()=>{ localStorage.removeItem('user'); setUser(null); };
  if(!user) return <Login onLogin={(u)=>{localStorage.setItem('user',u); setUser(u);}}/>;
  return (
    <BrowserRouter>
      <Navbar onLogout={logout}/>
      <div className="p-6 max-w-6xl mx-auto">
        <Routes>
          <Route path="/" element={<Navigate to="/suppliers"/>}/>
          <Route path="/suppliers" element={<Suppliers/>}/>
          <Route path="/shipments" element={<Shipments/>}/>
          <Route path="/deliveries" element={<Deliveries/>}/>
          <Route path="/reports" element={<Reports/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  );
}
