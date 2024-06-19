import express, { response } from 'express';
import morgan from 'morgan';
import cors from 'cors';
import { getUser } from './user-dao.mjs';
import path from 'path';
import passport from 'passport';
import LocalStrategy from 'passport-local';
import session from 'express-session';
import { fileURLToPath } from 'url';

import { getRandomMeme, getSevenCaptions, restoreAllMemes, isCaptionAssociatedToMeme,getCaptionByIdMeme,registerRound } from './mca-dao.mjs';

const app = express();
const port = 3001;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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



// API FOR MENAGE SESSIONS

app.post('/api/sessions', function (req, res, next) {
    passport.authenticate('local', (err, user, info) => {
        if (err)
            return next(err);
        if (!user) {
            // display wrong login messages
            return res.status(401).json({ error: info });
        }
        // success, perform the login and extablish a login session
        req.login(user, (err) => {
            if (err)
                return next(err);

            // req.user contains the authenticated user, we send all the user info back
            // this is coming from userDao.getUserByCredentials() in LocalStratecy Verify Function
            return res.json(req.user);
        });
    })(req, res, next);
});

// GET /api/sessions/current
// This route checks whether the user is logged in or not.
app.get('/api/sessions/current', (req, res) => {
    if (req.isAuthenticated()) {
        res.status(200).json(req.user);
    }
    else
        res.status(401).json({ error: 'Not authenticated' });
});

// DELETE /api/session/current
// This route is used for loggin out the current user.
app.delete('/api/sessions/current', (req, res) => {
    req.logout(() => {
        res.end();
    });
});

/* ROUTES */

// Route to get a random meme
app.get('/api/memes', (request, response) => {
    getRandomMeme()
        .then(meme => response.json(meme))
        .catch(() => response.status(500).end());
});

// Route to get 7 captions for a meme
app.get('/api/captions/meme/:id',  async (req,res) =>{
        try{
            const captions = await getSevenCaptions(req.params.id);
            if(captions.error){
                res.status(404).json(captions);
            } else {
                res.json(captions);
            }
        } catch (err) {
            res.status(500).end();
        }
});

// Route for checking if caption is correct
app.get('/api/memes/:memeId/captions/:captionId', async (req, res) => {
    try{
        const response = await isCaptionAssociatedToMeme(req.params.memeId, req.params.captionId);
        if(response.error){
            res.status(404).json(response);
        } else {
            res.json(response);
        }
    }catch(err){
        res.status(500).end();
    }
});

// Route to restore all memes
app.put('/api/memes', (request, response) => {
    restoreAllMemes()
        .then(() => response.json())
        .catch(() => response.status(500).end());
});

// Route to get all caption for a meme
app.get('/api/memes/:id/captions', async (request, response) => {
    try{
        const captions = await getCaptionByIdMeme(request.params.id);
        if(captions.error){
            response.status(404).json(captions);
        } else {
            response.json(captions);
        }
    } catch (err) {
        response.status(500).end();
    }
});
// route for register a round
app.post('/api/history', async (req, res) => {
    const { roundId, username, score, meme, answerCaption } = req.body;
    const result = await registerRound(roundId, username, score, meme, answerCaption);
    if (result.error) {
        res.status(404).json(result); // Rispondi con il messaggio di errore
    } else {
        res.json(result); // Rispondi con l'oggetto di successo
    }
});

app.use('/public/images', express.static(path.join(__dirname, 'public/images')));

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});