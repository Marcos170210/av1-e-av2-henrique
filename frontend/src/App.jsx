import { useEffect, useState } from 'react';
import AuthTela from './components/AuthTela';
import Dashboard from './components/Dashboard';
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('iot_token') || '');
  const [usuario, setUsuario] = useState(() => {
    const salvo = localStorage.getItem('iot_usuario');
    return salvo ? JSON.parse(salvo) : null;
  });

  useEffect(() => {
    if (!token) localStorage.removeItem('iot_usuario');
  }, [token]);

  function autenticar(novoToken, novoUsuario) {
    localStorage.setItem('iot_token', novoToken);
    localStorage.setItem('iot_usuario', JSON.stringify(novoUsuario));
    setToken(novoToken);
    setUsuario(novoUsuario);
  }

  function logout() {
    localStorage.removeItem('iot_token');
    localStorage.removeItem('iot_usuario');
    setToken('');
    setUsuario(null);
  }

  return token && usuario
    ? <Dashboard usuario={usuario} token={token} aoLogout={logout} />
    : <AuthTela aoAutenticar={autenticar} />;
}

export default App;
