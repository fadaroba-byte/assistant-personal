import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Dashboard(){
  const [user, setUser] = useState(null);

  useEffect(()=>{
    async function load(){
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/auth/me', { headers: { Authorization: `Bearer ${token}` }});
      setUser(res.data.user);
    }
    load();
  }, []);

  return (
    <div className='container'>
      <h1>Dashboard</h1>
      {user ? <div>Bienvenido, <strong>{user.name || user.email}</strong></div> : <div>Cargando...</div>}
      <nav style={{marginTop:20}}>
        <Link to='/tasks' style={{marginRight:10}}>Tareas</Link>
        <Link to='/chat'>Chat</Link>
      </nav>
    </div>
  );
}
