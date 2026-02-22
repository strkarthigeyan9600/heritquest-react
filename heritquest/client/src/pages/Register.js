import React, { useState } from 'react';
import { register } from '../services/api';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const res = await register({ name, email, password });
    localStorage.setItem('token', res.data.token);
    alert('Registered and logged in');
  };

  return (
    <form onSubmit={submit} className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h3 className="text-xl mb-4">Create account</h3>
      <input className="w-full p-2 border mb-3" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input className="w-full p-2 border mb-3" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" className="w-full p-2 border mb-3" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button className="px-4 py-2 bg-amber-500 text-white rounded">Register</button>
    </form>
  );
}
