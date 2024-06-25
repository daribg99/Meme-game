import { useEffect, useState } from 'react'
import './App.css'
import { Menu } from './components/Menu.jsx';
import { LoginForm } from './components/AuthComponents.jsx';
import { NotFound } from './components/NotFoundComponent.jsx';
import { Routes, Route } from 'react-router-dom';
import { Game } from './components/PageLayoutComponent.jsx';
import { History } from './components/History.jsx';
import { Header } from './components/Header.jsx';


import API from './API.js';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [feedback, setFeedback] = useState('');

  const [message, setMessage] = useState({ msg: '', type: '' });
  const [meme, setMeme] = useState(null);
  const [captions, setCaptions] = useState([]);
  const [shouldRefresh, setShouldRefresh] = useState(true);

  useEffect(() => {
    console.log("App.js: useEffect");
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
    API.getUserInfo()
      .then(user => {
        setLoggedIn(true);
        setUser(user);
      })
      .catch(e => {
        if (e.message === "Unauthorized") {
          setLoggedIn(false);
          setUser(null);
          console.log("User not logged in");
        } else {
          if (loggedIn) {
            setFeedbackFromError(e);
          }
        }
      });
  }, []);

  const handleLogin = async (credentials) => {
    const user = await API.logIn(credentials);
    setUser(user); setLoggedIn(true);
    setFeedback("Welcome, " + user.name);
  };
  const handleLogout = async () => {
    await API.logOut();
    setLoggedIn(false); setUser(null);
  };

  return (
    <>
      <Header logout={handleLogout} login={handleLogin} loggedIn={loggedIn} />
      <Routes>
        <Route path='/' element={<LoginForm login={handleLogin} user={user} />} />
        <Route path='/menu/' element={<Menu setShouldRefresh={setShouldRefresh} logout={handleLogout} login={handleLogin} user={user} loggedIn={loggedIn} />} />
        <Route path='/menu/game' element={<Game user={user} loggedIn={loggedIn} setShouldRefresh={setShouldRefresh} meme={meme} captions={captions} />} /> {/* Utilizza Outlet per inserire Header e Game insieme */}
        <Route path='/menu/history' element={<History loggedIn={loggedIn} user={user} login={handleLogin} logout={handleLogout} />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </>
  )
}


export default App
