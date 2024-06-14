import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import API from './API.mjs';
import { LoginForm } from './components/AuthComponents.jsx';
import { NotFound } from './components/NotFoundComponent.jsx';
import {  Routes, Route } from 'react-router-dom';
import { Game } from './components/PageLayoutComponent.jsx';
import { Outlet } from 'react-router-dom';
import { Header } from './components/Header.jsx';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState('');
  const [message, setMessage] = useState({ msg: '', type: '' });

  const [count, setCount] = useState(0)
  /*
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
  }
  */
  /*
     return (
         <>
           <div className="background-orange">
             <a href="https://vitejs.dev" target="_blank">
               <img src={viteLogo} className="logo" alt="Vite logo" />
             </a>
             <a href="https://react.dev" target="_blank">
               <img src={reactLogo} className="logo react" alt="React logo" />
             </a>
           </div>
           <h1>Vite + React</h1>
           <div className="card">
             <button onClick={() => setCount((count) => count + 1)}>
               count is {count}
             </button>
             <p>
               Edit <code>src/App.jsx</code> and save to test HMR
             </p>
           </div>
           <p className="read-the-docs">
             Click on the Vite and React logos to learn more
           </p>
         </>
    )
     */
  return (
   <>
    
    <Routes>
      <Route path='/' element={<LoginForm />} />
      <Route path='/memes/' element={<Game />} /> {/* Utilizza Outlet per inserire Header e Game insieme */}
      <Route path='*' element={<NotFound />} />
    </Routes>
    </>
      
    
  )
  
}


export default App
