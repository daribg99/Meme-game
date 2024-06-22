import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Menu } from './components/Menu.jsx';
import { LoginForm } from './components/AuthComponents.jsx';
import { NotFound } from './components/NotFoundComponent.jsx';
import {  Routes, Route } from 'react-router-dom';
import { Game } from './components/PageLayoutComponent.jsx';
import { History } from './components/History.jsx';
import { Outlet } from 'react-router-dom';
import { Header } from './components/Header.jsx';
import { Test } from './components/Test.jsx';

import API from './API.js';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
const [feedback, setFeedback] = useState('');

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
            const caps = await API.getSevenCaptions(meme.id);
            setCaptions(caps);
        } catch (error) {
            console.error("Errore durante il fetch dei meme e delle captions", error);
        }
    };
    fetchMemeAndCaptions();
}, [shouldRefresh]);

useEffect(() => {
  // Checking if the user is already logged-in
  // This useEffect is called only the first time the component is mounted (i.e., when the page is (re)loaded.)
  API.getUserInfo()
    .then(user => {
      setLoggedIn(true);
      setUser(user);  // here you have the user info, if already logged in
    })
    .catch(e => {
      if (e.message === "Unauthorized") {
        setLoggedIn(false);
        setUser(null);
      } else {
        if (loggedIn) { // printing error only if the state is inconsistent (i.e., the app was configured to be logged-in)
          setFeedbackFromError(e);
        }
      }
    });
}, []);

const handleLogin = async (credentials) => {
  const user = await API.logIn(credentials);
  setUser(user); setLoggedIn(true);
  setFeedback("Welcome, "+user.name);
};
const handleLogout = async () => {
  console.log("Logging out...");
  await API.logOut();
  // clean up everything
  setLoggedIn(false); setUser(null);
};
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
    <Header logout={handleLogout} login={handleLogin} loggedIn={loggedIn}/>
    <Routes>
      <Route path='/'  element={<LoginForm login={handleLogin} user={user}/>} />
      <Route path='/menu/'  element={<Menu logout={handleLogout} login={handleLogin} user={user} loggedIn={loggedIn} />}/>
      <Route path='/menu/game'  element={<Game user={user} loggedIn={loggedIn} setShouldRefresh={setShouldRefresh} meme={meme} captions={captions} />} /> {/* Utilizza Outlet per inserire Header e Game insieme */}
      <Route path='/menu/history'  element={<History loggedIn={loggedIn} user = {user} login={handleLogin} logout={handleLogout} />}/>
      <Route path='/test' element={<Test/>} />
      <Route path='*' element={<NotFound />} />
   </Routes>
    </>
      
    
  )
  
}


export default App
