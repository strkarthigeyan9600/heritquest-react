import React, { useState } from 'react';
import { login } from '../services/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const res = await login({ email, password });
    localStorage.setItem('token', res.data.token);
    alert('Logged in (token stored)');
  };

  return (
    <form onSubmit={submit} className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h3 className="text-xl mb-4">Sign in</h3>
      <input className="w-full p-2 border mb-3" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" className="w-full p-2 border mb-3" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button className="px-4 py-2 bg-amber-500 text-white rounded">Sign In</button>
    </form>
  );
}
