[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-24ddc0f5d75046c5622901739e7c5dd533143b0c8e959d652212380cedb1ea36.svg)](https://classroom.github.com/a/J0Dv0VMM)
# Exam #N: "Exam Title"
## Student: s123456 BAGNARA DARIO 

## React Client Application Routes

- Route `/`: page content and purpose
- Route `/something/:param`: page content and purpose, param specification
- ...
- Route `/`: this route contains login form, to perform login or enter without an account
- Route `/menu/`: this page is a middle page between login and game, and allow user to choose between start a game or, in case of logged user, see his profile 
- Route `/menu/game`: this route is used to play game
- Route `/menu/history`: in this page, the user can see his history and his information 
- Route `*`: it is used if not valid root is typed

## API Server

- POST `/api/something`
  - request parameters and request body content
  - response body content
- GET `/api/something`
  - request parameters
  - response body content
- POST `/api/something`
  - request parameters and request body content
  - response body content
- ...
- POST `/api/sessions`
  - the request body contains the credentials
  - the response is all the user information, contained in req.user, which contains the authenticated user
- GET `/api/sessions/current`
  - it check if the user is logged in. No parameters or body content
  - the response are the users info, if user is logged in, or otherwise an error message 'Not authenticated'
- DELETE `/api/sessions/current`
  - used to perform logout. No parameters or body content
  - it return 200 status
- GET `/api/memes`
  - used to get a random meme. No parameter or body content
  - it return a json with meme or 500 error
- GET `/api/captions/meme/:id` 
  - it used to get 7 random captions, 5  false captions and 2 correct, for a specific meme. Parameter:
    * 'id' parameter is the id of the meme 
  - it return all the 7 caption in a json
- GET `/api/memes/:memeId/captions/:captionId`
  - it is used to check if a caption is correct for a meme. Parameters are
    * memeId: is the id of the meme
    * captionId: is the id of the caption 
  - it return true or false 
- PUT `/api/memes`
  - it is used to set Used=1 for al meme. No parameters
  - it return 200 status or 500 if error
- GET `/api/memes/:id/captions`
  - it is used to get all captions for a meme. Parameters:
    * 'id': id of the meme
  - it return all the associated captions in a json
- POST `/api/history`
  - it is used to register a round for a player. Body contentent:
    * the body contains roundId, userId, date, score, meme of the last round
  - it return true or false
- GET `/api/history/:userId`
  - it is used to get the history of the player. Parameters:
    * 'userId': the id of the player
  - it return all the round of all the game in a json
    

## Database Tables

- Table `users` - contains xx yy zz
- Table `something` - contains ww qq ss
- ...

## Main React Components

- `ListOfSomething` (in `List.js`): component purpose and main functionality
- `GreatButton` (in `GreatButton.js`): component purpose and main functionality
- ...

(only _main_ components, minor ones may be skipped)

## Screenshot

![Screenshot](./img/screenshot.jpg)

## Users Credentials

- username, password (plus any other requested info)
- username, password (plus any other requested info)
