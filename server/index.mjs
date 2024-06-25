import express, { response } from 'express';
import morgan from 'morgan';
import cors from 'cors';
import UserDao from "./user-dao.mjs";
import path from 'path';
import passport from 'passport';
import LocalStrategy from 'passport-local';
import session from 'express-session';
import { fileURLToPath } from 'url';

import { getRandomMeme, getSevenCaptions, restoreAllMemes, isCaptionAssociatedToMeme,getCaptionByIdMeme,registerRound,getHistory } from './mca-dao.mjs';
import { check } from 'express-validator';

const userDao = new UserDao();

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
passport.use(new LocalStrategy(async function verify(username, password, callback) {
    const user = await userDao.getUserByCredentials(username, password)
    if(!user)
      return callback(null, false, 'Incorrect username or password');

    return callback(null, user); // NOTE: user info in the session (all fields returned by userDao.getUserByCredentials(), i.e, id, username, name)
}));

// Serializing in the session the user object given from LocalStrategy(verify).
passport.serializeUser(function (user, callback) { // this user is id + username + name
    callback(null, user);
});

// Starting from the data in the session, we extract the current (logged-in) user.
passport.deserializeUser(function (user, callback) { // this user is id + email + name
    return callback(null, user); // this will be available in req.user

    // In this method, if needed, we can do extra check here (e.g., double check that the user is still in the database, etc.)
    // e.g.: return userDao.getUserById(id).then(user => callback(null, user)).catch(err => callback(err, null));
});


app.use(session({
  secret: "This is a very secret information used to initialize the session!",
  resave: false,
  saveUninitialized: false,
}));
app.use(passport.authenticate('session'));


/** Defining authentication verification middleware **/
const isLoggedIn = (req, res, next) => {
    if(req.isAuthenticated()) {
      return next();
    }
    return res.status(401).json({error: 'Not authorized'});
}


/*** Utility Functions ***/

// This function is used to handle validation errors
const onValidationErrors = (validationResult, res) => {
    const errors = validationResult.formatWith(errorFormatter);
    return res.status(422).json({validationErrors: errors.mapped()});
};

// Only keep the error message in the response
const errorFormatter = ({msg}) => {
    return msg;
};
/*
const filmValidation = [
    check('title').isString().notEmpty(),
    check('favorite').isBoolean().optional(),
    check('watchDate').optional({nullable: true}).isISO8601({strict: true}).toDate(),  // valid ISO date, without time
    check('rating').optional({nullable: true}).isInt({min: 1, max: 5}),
];
*/

/*** Users APIs ***/

// POST /api/sessions
// This route is used for performing login.
app.post('/api/sessions', function(req, res, next) {
    passport.authenticate('local', (err, user, info) => {
      if (err)
        return next(err);
        if (!user) {
          // display wrong login messages
          return res.status(401).json({ error: info});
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
    if(req.isAuthenticated()) {
      res.status(200).json(req.user);}
    else
      res.status(401).json({error: 'Not authenticated'});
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
app.get('/api/captions/meme/:id', 
    async (req,res) =>{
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
app.get('/api/memes/:memeId/captions/:captionId', 
    async (req, res) => {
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
app.get('/api/memes/:id/captions', 
    async (request, response) => {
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
app.post('/api/history', 
    isLoggedIn,
    /*
    check('roundId').isInt({min: 1, max: 3}),
    check('username').isString().notEmpty(),
    check('date').isString().notEmpty(),
    check('score').isInt({min: 0}),
    check('meme').isString().notEmpty,
    */
    async (req, res) => {
    const { roundId, userId, date, score, meme } = req.body;
    const result = await registerRound(roundId, userId, date,score, meme );
    if (result.error) {
        res.status(404).json(result); // Rispondi con il messaggio di errore
    } else {
        res.json(result); // Rispondi con l'oggetto di successo
    }
});
// route for get player history
app.get('/api/history/:userId',
    async (req, res) => {
        try{
            const history = await getHistory(req.params.userId);
            if(history.error){
                res.status(404).json(history);
            } else {
                res.json(history);
            }
        } catch (err) {
            res.status(500).end();
        }
    });



app.use('/public/images', express.static(path.join(__dirname, 'public/images')));

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});