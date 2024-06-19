import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Menu } from './components/Menu.jsx';
import { LoginForm } from './components/AuthComponents.jsx';
import { NotFound } from './components/NotFoundComponent.jsx';
import {  Routes, Route } from 'react-router-dom';
import { Game } from './components/PageLayoutComponent.jsx';
import { Outlet } from 'react-router-dom';
import { Header } from './components/Header.jsx';
import API from './API.js';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState('');
  const [message, setMessage] = useState({ msg: '', type: '' });

  const [count, setCount] = useState(0)

  const [meme,setMeme] = useState(null);
  const [captions,setCaptions] = useState([]);
  const [shouldRefresh, setShouldRefresh] = useState(true);

  useEffect(() => {
    const fetchMemeAndCaptions = async () => {
        try {
            const meme = await API.getRandomMeme();
            setMeme(meme);  
            console.log("Il meme in App è: " + meme.id + " " + meme.image + " " + meme.used)         
            const caps = await API.getSevenCaptions(meme.id);
            setCaptions(caps);
        } catch (error) {
            console.error("Errore durante il fetch dei meme e delle captions", error);
        }
    };
    fetchMemeAndCaptions();
}, [shouldRefresh]);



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
      <Route path='/' loggedIn={loggedIn} element={<LoginForm />} />
      <Route path='/menu/'  element={<Menu loggedIn={loggedIn} />}/>
      <Route path='/menu/game'  element={<Game loggedIn={loggedIn} setShouldRefresh={setShouldRefresh} meme={meme} captions={captions} />} /> {/* Utilizza Outlet per inserire Header e Game insieme */}
      <Route path='*' element={<NotFound />} />
    </Routes>
    </>
      
    
  )
  
}


export default App
