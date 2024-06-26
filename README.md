[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-24ddc0f5d75046c5622901739e7c5dd533143b0c8e959d652212380cedb1ea36.svg)](https://classroom.github.com/a/J0Dv0VMM)
# Exam #1: "Gioco dei Meme"
## Student: s333985 BAGNARA DARIO 

## React Client Application Routes

- Route `/`: this route contains login form, to perform login or enter without an account
- Route `/menu/`: this page is a middle page between login and game, and allow user to choose between start a game or, in case of logged user, see his profile 
- Route `/menu/game`: this route is used to play game
- Route `/menu/history`: in this page, the user can see his history and his information 
- Route `*`: it is used if not valid root is typed

## API Server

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
    * `id` parameter is the id of the meme 
  - it return all the 7 caption in a json
- GET `/api/memes/:memeId/captions/:captionId`
  - it is used to check if a caption is correct for a meme. Parameters are
    * `memeId`: is the id of the meme
    * `captionId`: is the id of the caption 
  - it return true or false 
- PUT `/api/memes`
  - it is used to set Used=1 for al meme. No parameters
  - it return 200 status or 500 if error
- GET `/api/memes/:id/captions`
  - it is used to get all captions for a meme. Parameters:
    * `id`: id of the meme
  - it return all the associated captions in a json
- POST `/api/history`
  - it is used to register a round for a player. Body contentent:
    * `roundId`: the id of the game
    * `userId`: the number of the round
    * `date`: the date the round was played
    * `score`: the score of the round
    * `meme`: the meme selected for that round 
  - it return true or false
- GET `/api/history/:userId`
  - it is used to get the history of the player. Parameters:
    * `userId`: the id of the player
  - it return all the round of all the game in a json
    

## Database Tables

- Table `MEME`
  * `id`: the meme's id
  * `image`: the path of the image
  * `used`: a boolean to set if the meme is already used or not
- Table `CAPTIONS`
  * `id`: the caption's id
  * `text`: the text
- Table `ASSOCIATIONS`
  * `idMeme`: the meme's id
  * `idCaption`: the caption's id associated to the meme
- Table `USERS`
  * `id`: an integer that identify the user
  * `email`: email of the user
  * `name`: name (not necessarily the real one ) of the users
  * `hash`: the hash rapresented the password
  * `salt`: salt to add the the password to generate the hash
- Table `HISTORY`
  * `gameId`: the id of the game
  * `roundId`: the number of the round
  * `date`: the date the round was played
  * `score`: the score of the round 
  * `meme`: the meme selected for that round

## Main React Components

- `LoginForm` ( in `AuthComponents.jsx` ): components that provides login form or allow to play without an account
- `Header`( in `Header.jsx`): "it is the navbar present throughout the game. It contains the name of the game, and if the user is logged in, it includes the menu, profile, and logout buttons. Otherwise, it only includes the login button.
- `Game` ( in `PageLayoutComponent.jsx` ): componenet to set page layout 
- `Menu` ( in `Menu.jsx` ): it contains the button to start and game, and allow to view user profile if he is logged in
- `TableCaptions` ( in `PageLayoutComponent.jsx` ): component that provides the list of caption to be selected, and  contains the logic for handling button presses for selecting an option and controlling the modal
- `MyVerticallyCenteredModal` ( in `TableCaptions` ): it is the modal that appears when an option is selected. It handles the end of a round or the game in case the user is not logged in. 
## Screenshot

![Screenshot](./images_readme/screen1.png)
![Screenshot](./images_readme/screen2.png)

## Users Credentials

- dario@gmail.com, pass2024
- mattia@gmail.com, pass2024
