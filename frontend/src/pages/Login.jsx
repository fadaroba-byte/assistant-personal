import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      nav('/');
    } catch(err){
      setErr(err.response?.data?.error || 'Error');
    }
  }

  return (
    <div className='container'>
      <h1>Entrar</h1>
      <form onSubmit={submit} style={{display:'grid',gap:10,maxWidth:400}}>
        <input className='input' placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} />
        <input type='password' className='input' placeholder='Password' value={password} onChange={e=>setPassword(e.target.value)} />
        <button className='btn' type='submit'>Entrar</button>
        {err && <div style={{color:'red'}}>{err}</div>}
      </form>
      <div style={{marginTop:20}}>
        <strong>Nota:</strong> Registra un usuario usando la API o teclea las credenciales en la base de datos.
      </div>
    </div>
  );
}
