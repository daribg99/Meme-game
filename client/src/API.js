import { Meme,Association } from "../../server/MCAModels.mjs";
import Caption from "./models/Caption";
const SERVER_URL = 'http://localhost:3001/api';


const logIn = async (credentials) => {
    return await fetch(SERVER_URL + '/sessions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',  // this parameter specifies that authentication cookie must be forwared. It is included in all the authenticated APIs.
        body: JSON.stringify(credentials),
    }).then(handleInvalidResponse)
    .then(response => response.json());
};
  

const getUserInfo = async () => {
    return await fetch(SERVER_URL + '/sessions/current', {
        credentials: 'include'
    }).then(handleInvalidResponse)
    .then(response => response.json());
};
  
  
  const logOut = async() => {
    return await fetch(SERVER_URL + '/sessions/current', {
      method: 'DELETE',
      credentials: 'include'
    }).then(handleInvalidResponse);
  }

  function handleInvalidResponse(response) {
    if (!response.ok) { throw Error(response.statusText) }
    let type = response.headers.get('Content-Type');
    if (type !== null && type.indexOf('application/json') === -1){
        throw new TypeError(`Expected JSON, got ${type}`)
    }
    return response;
}

async function getRandomMeme(){
    const meme = await fetch(SERVER_URL + '/memes', {
        credentials: 'include'
    }).then(response => response.json()).then(data => new Meme(data.id,data.image,data.used));
    return meme;
}
    

async function getSevenCaptions(id){
        const captions = await fetch(SERVER_URL + '/captions/meme/' + id, { credentials: 'include' })
          .then(handleInvalidResponse)
          .then(response => response.json())
            .then(mapApiCaptionsToCaptions);  
        return captions;
}

async function isCaptionAssociatedToMeme(memeId, captionId){
    const result = await fetch(SERVER_URL + '/memes/' + memeId + '/captions/' + captionId, { credentials: 'include' })
    .then(handleInvalidResponse)
    .then(response => response.json())
    return result;
}

async function getCaptionByIdMeme(memeid){
    const result = await fetch(SERVER_URL + '/memes/' + memeid + '/captions', { credentials: 'include' })
    .then(handleInvalidResponse)
    .then(response => response.json())
    .then(mapApiCaptionsToCaptions);
    return result;
}
async function restoreAllMemes(){
    return await fetch(SERVER_URL + '/memes', {
        method: 'PUT',
        credentials: 'include'
    }).then(handleInvalidResponse);
}

async function registerRound(roundId, username, date, score, meme) {
    // Costruisci il corpo della richiesta
    const requestBody = {
        roundId: roundId,
        username: username,
        date:date,
        score: score,
        meme: meme.image,
    };

    // Configura le opzioni della richiesta
    const requestOptions = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody),
        credentials: 'include'
    };
    // Esegui la richiesta e gestisci la risposta
    try {
        const response = await fetch(SERVER_URL + '/history', requestOptions);
        return handleInvalidResponse(response);
    } catch (error) {
        console.error('Errore nella richiesta:', error);
        throw error;
    }

}

async function getHistory(userId){
    const response = await fetch(SERVER_URL + '/history/' + userId, { credentials: 'include' })
    .then(handleInvalidResponse)
    .then(response => response.json());
    return response;
}

function mapApiCaptionsToCaptions(apiCaptions){
    return apiCaptions.map(caption => new Caption(caption.id,caption.text));
}
export default { logIn, getUserInfo, logOut, getRandomMeme, getSevenCaptions, isCaptionAssociatedToMeme,getCaptionByIdMeme, restoreAllMemes, registerRound,getHistory };
