import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Tasks(){
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  useEffect(()=>{ load(); }, []);

  async function load(){
    const token = localStorage.getItem('token');
    const res = await axios.get('/api/tasks', { headers: { Authorization: `Bearer ${token}` }});
    setTasks(res.data.tasks);
  }

  async function add(){
    const token = localStorage.getItem('token');
    if(!title) return;
    await axios.post('/api/tasks', { title }, { headers: { Authorization: `Bearer ${token}` }});
    setTitle('');
    load();
  }

  async function toggle(t){
    const token = localStorage.getItem('token');
    await axios.put(`/api/tasks/${t.id}`, { completed: !t.completed }, { headers: { Authorization: `Bearer ${token}` }});
    load();
  }

  async function remove(t){
    const token = localStorage.getItem('token');
    await axios.delete(`/api/tasks/${t.id}`, { headers: { Authorization: `Bearer ${token}` }});
    load();
  }

  return (
    <div className='container'>
      <h1>Tareas</h1>
      <div style={{display:'flex',gap:8,marginBottom:12}}>
        <input className='input' value={title} onChange={e=>setTitle(e.target.value)} placeholder='Nueva tarea' />
        <button className='btn' onClick={add}>Agregar</button>
      </div>
      <ul>
        {tasks.map(t=>(
          <li key={t.id} style={{marginBottom:8}}>
            <input type='checkbox' checked={t.completed} onChange={()=>toggle(t)} />{' '}
            {t.title} {' '}
            <button onClick={()=>remove(t)} style={{marginLeft:8}}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
