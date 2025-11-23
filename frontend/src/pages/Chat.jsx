import React, { useState } from 'react';
import axios from 'axios';

export default function Chat(){
  const [text, setText] = useState('');
  const [log, setLog] = useState([]);

  async function send(){
    if(!text) return;
    const token = localStorage.getItem('token');
    const res = await axios.post('/api/conversations', { message: text }, { headers: { Authorization: `Bearer ${token}` }});
    setLog(l => [...l, { from:'user', text }, { from:'bot', text: res.data.reply }]);
    setText('');
  }

  return (
    <div className='container'>
      <h1>Chat con Asistente</h1>
      <div style={{height:240,overflow:'auto',border:'1px solid #e5e7eb',padding:10,marginBottom:10}}>
        {log.map((m,i)=> <div key={i}><strong>{m.from}:</strong> {m.text}</div>)}
      </div>
      <div style={{display:'flex',gap:8}}>
        <input className='input' value={text} onChange={e=>setText(e.target.value)} />
        <button className='btn' onClick={send}>Enviar</button>
      </div>
    </div>
  );
}
