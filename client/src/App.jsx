import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import API from './API.mjs';
import { LoginForm } from './components/AuthComponents.jsx';
import { NotFound } from './components/NotFoundComponent.jsx';
import { Routes, Route } from 'react-router-dom';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState('');
  const [message, setMessage] = useState({ msg: '', type: '' });

  useEffect(() => {
    const checkAuth = async () => {
      const user = await API.getUserInfo(); // we have the user info here
      setLoggedIn(true);
      setUser(user);
    };
    checkAuth();
  }, []);

  const handleLogin = async (credentials) => {
    try {
      const user = await API.logIn(credentials);
      setLoggedIn(true);
      setUser(user);
    } catch (err) {
      setMessage({ msg: err, type: 'danger' });
    }

    return (
      <Routes>
        <Route path='/' element={
          <LoginForm login={handleLogin} />
        } />
        <Route path='*' element={<NotFound/>} />
      </Routes>


    )
  }
}

export default App
