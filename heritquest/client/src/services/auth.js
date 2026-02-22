import { login as apiLogin, register as apiRegister } from './api';

export async function login(email, password){
  const res = await apiLogin({ email, password });
  if (res.data.token) localStorage.setItem('token', res.data.token);
  return res.data;
}

export async function register(name, email, password){
  const res = await apiRegister({ name, email, password });
  if (res.data.token) localStorage.setItem('token', res.data.token);
  return res.data;
}

export function logout(){
  localStorage.removeItem('token');
}
