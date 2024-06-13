import express, { response } from 'express';
import morgan from 'morgan';
import cors from 'cors';
import { getUser } from './user-dao.mjs';

import passport from 'passport';
import LocalStrategy from 'passport-local';
import session from 'express-session';

import { getRandomMeme, restoreAllMemes } from './mca-dao.mjs';

const app = express();
const port = 3001;

// middleware
app.use(express.json());
app.use(morgan('dev'));

const corsOptions = {
    origin: 'http://localhost:5173',
    optionsSuccessStatus: 200,
    credentials: true
};
app.use(cors(corsOptions));

// Passport: set up local strategy -- NEW
passport.use(new LocalStrategy(async function verify(username, password, cb) {
    const user = await getUser(username, password);
    if (!user)
        return cb(null, false, 'Incorrect username or password.');

    return cb(null, user);
}));

passport.serializeUser(function (user, cb) {
    cb(null, user);
});

passport.deserializeUser(function (user, cb) {
    return cb(null, user);
    // if needed, we can do extra check here (e.g., double check that the user is still in the database, etc.)
});

const isLoggedIn = (req, res, next) => {
    if (req.isAuthenticated()) {
        return next();
    }
    return res.status(401).json({ error: 'Not authorized' });
}

app.use(session({
    secret: "shhhhh... it's a secret!",
    resave: false, // sessione non salvata ad ogni richiesta se non modificata
    saveUninitialized: false, // non crea cookie non necessari
}));
app.use(passport.authenticate('session'));

/* ROUTES */

// GET /api/meme
app.get('/api/memes', (request, response) => {
    getRandomMeme()
        .then(meme => response.json(meme))
        .catch(() => response.status(500).end());
});

// PUT api/memes
app.put('/api/memes', (request, response) => {
    restoreAllMemes()
        .then( () => response.json())
        .catch(() => response.status(500).end());
});

// POST /api/sessions
app.post('/api/sessions', function (req, res, next) {
    passport.authenticate('local', function (err, user, info) {
        if (err) {
            return next(err);
        }
        if (!user) {
            return res.status(401).send(info);
        }
        req.logIn(user, function (err) {
            if (err) {
                return next(err);
            }
            return res.status(201).json(req.user); // req.user contiene i dati dell'utente autenticato e mandiamo indietro i dati dell'utente
        });
    })(req, res, next);
});



// DELETE /api/session/current -- NEW
app.delete('/api/sessions/current', (req, res) => {
    req.logout(() => {
        res.end();
    });
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});