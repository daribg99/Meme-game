import { Meme, Caption, Association } from './MCAModels.mjs';
import {dbMeme} from './db.mjs';
import dayjs from 'dayjs';

// Funzione per ottenere 1 meme casuale e non ancora usati
export const getRandomMeme = () => {
    return new Promise((resolve, reject) => {
        const sqlSelect = 'SELECT * FROM MEME WHERE used = 0 ORDER BY RANDOM() LIMIT 1';
        dbMeme.get(sqlSelect, [], (err, row) => {
            if (err) {
                return reject(err);
            }
            if (!row) {
                return reject(new Error("No unused memes found"));
            }
            const meme = new Meme(row.id, row.image, 1);
            const sqlUpdate = 'UPDATE MEME SET used = 1 WHERE id = ?';
            dbMeme.run(sqlUpdate, [meme.id], (err) => {
                if (err) {
                    return reject(err);
                }
                resolve(meme);
            });
        });
    });
};



export const restoreAllMemes = () => {
    return new Promise((resolve, reject) => {
        const sql = 'UPDATE meme SET Used = 0';
        dbMeme.run(sql, [], (err) => {
            if (err) {
                reject(err);
            }
            resolve();
        });
    });
}
// Funzione per ottenere un meme dato un id
export const getMemeById = (id) => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM meme WHERE id = ?';
        dbMeme.get(sql, [id], (err, row) => {
            if (err) {
                reject(err);
            } else if (row === undefined) {
                resolve({ error: 'Meme not found!' });
            } else {
                const meme = new Meme(row.id, row.image);
                resolve(meme);
            }
        });
    });
}

// Funzione per ottenere una caption dato un id
export const getCaptionById = (id) => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM caption WHERE id = ?';
        dbMeme.get(sql, [id], (err, row) => {
            if (err) {
                reject(err);
            } else if (row === undefined) {
                resolve({ error: 'Caption not found!' });
            } else {
                const caption = new Caption(row.id, row.text);
                resolve(caption);
            }
        });
    });
}

// Funzione per controllare se una caption è associata a un meme
export const isCaptionAssociatedToMeme = (idMeme, idCaption) => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM associations WHERE IdMeme = ? AND IdCaption = ?';
        dbMeme.get(sql, [idMeme, idCaption], (err, row) => {
            if (err) {
                reject(err);
            } else {
                resolve(row !== undefined);
            }
        });
    });
}
const shuffleArray = (array) => {
    for(let i = array.length-1;i>0;i--){
        const j = Math.floor(Math.random()*(i+1));
        const temp = array[i];
        array[i]=array[j];
        array[j]=temp;
    }
    return array;
}

// Funzione per recuperare 7 caption, 5 casuali e 2 associate a un meme
export const getSevenCaptions = (idMeme) => {
    return new Promise((resolve, reject) => {
        const correctCaptions = [];
        const allCorrectCaptionIds = [];
        let finalCaptions = [];

        // Estraggo tutte le caption associate al meme
        const sqlCorrect = 'SELECT * FROM associations WHERE IdMeme = ? ORDER BY RANDOM() LIMIT 2';
        dbMeme.all(sqlCorrect, [idMeme], (err, rows) => {
            if (err) {
                reject(err);
            } else {
                rows.forEach(row => {
                    correctCaptions.push(row.idCaption);
                });

                // Estraggo tutti gli id delle caption associate al meme
                const sqlAllCorrect = 'SELECT idCaption FROM associations WHERE IdMeme = ? ORDER BY RANDOM()';
                dbMeme.all(sqlAllCorrect, [idMeme], (err, rows) => {
                    if (err) {
                        reject(err);
                    } else {
                        rows.forEach(row => {
                            allCorrectCaptionIds.push(row.idCaption);
                        });

                        // Estraggo 5 caption casuali non associate al meme
                        const sqlIncorrect = `SELECT * FROM captions WHERE id NOT IN (${allCorrectCaptionIds.join(',')}) ORDER BY RANDOM() LIMIT 5`;
                        dbMeme.all(sqlIncorrect, (err, rows) => {
                            if (err) {
                                reject(err);
                            } else {
                                rows.forEach(row => {
                                    finalCaptions.push(new Caption(row.id, row.text));
                                });

                                // Estraggo il campo text per le 2 caption corrette
                                const sqlCaptions = `SELECT * FROM captions WHERE id IN (${correctCaptions.join(',')})`;
                                dbMeme.all(sqlCaptions, (err, rows) => {
                                    if (err) {
                                        reject(err);
                                    } else {
                                        rows.forEach(row => {
                                            finalCaptions.push(new Caption(row.id, row.text));
                                        });
                                        finalCaptions = shuffleArray(finalCaptions);
                                        resolve(shuffleArray(finalCaptions));
                                    }
                                });
                            }
                        });
                    }
                });
            }
        });
    });
};

// Funzione per ottenere tutte le caption associate a un meme
export const getCaptionByIdMeme = (idMeme) => {
    return new Promise((resolve, reject) => {
        // ottengo gli ID delle captions associate al meme
        const sql = 'SELECT * FROM associations WHERE IdMeme = ?';
        dbMeme.all(sql, [idMeme], (err, associationRows) => {
            if (err) {
                reject(err);
            } else {
                // recupero le captions complete
                const captions = [];
                const idCaptions = associationRows.map(row => row.idCaption); // Extracting ids from associationRows
                const placeholders = idCaptions.map(() => '?').join(','); // Creating placeholders for SQL IN clause
                const captionSql = `SELECT * FROM captions WHERE id IN (${placeholders})`;
                dbMeme.all(captionSql, idCaptions, (err, captionRows) => { // Executing the second query
                    if (err) {
                        reject(err);
                    } else {
                        captionRows.forEach(row => {
                            captions.push(new Caption(row.id, row.text));
                        });
                        resolve(captions);
                    }
                });
            }
        });
    });
}



export const registerRound = (roundId, userId, date, score, meme) => {
    return new Promise((resolve, reject) => {
        // Trova l'ultimo gameId del giocatore
        const findLastGameSql = 'SELECT MAX(gameId) as maxGameId FROM HISTORY WHERE userId = ?';
        
        dbMeme.get(findLastGameSql, [userId], (err, row) => {
            if (err) {
                reject({ error: err.message });
            } else {
                if (row != null) { // there are games
                    const gameId = roundId ===1 ? (row.maxGameId+1) : (row.maxGameId );
                    const insertSql = 'INSERT INTO HISTORY (gameId, roundId, userId, date, score, meme) VALUES (?, ?, ?, ?, ?, ?)';
                    dbMeme.run(insertSql, [gameId, roundId, userId, date, score, meme ], (err) => {
                        if (err) {
                            resolve({ error: err.message });
                        } else {
                            resolve({ success: true });
                        }
                    });
                } else {
                    const insertSql = 'INSERT INTO HISTORY (gameId, roundId, userId, date, score, meme) VALUES (?, ?, ?, ?, ?, ?)';
                    dbMeme.run(insertSql, [1, roundId, userId, dayjs().format("YYYY-MM-DD"), score, meme, answerCaption], (err) => {
                        if (err) {
                            resolve({ error: err.message });
                        } else {
                            resolve({ success: true });
                        }
                    });
                }
            }
        });
    });
};

export const getHistory = (userId) => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM history WHERE userId = ?';
        dbMeme.all(sql, [userId], (err, rows) => {
            if (err) {
                reject(err);
            } else {
                const history = rows.map(row => {
                    return {
                        gameId: row.gameId,
                        roundId: row.roundId,
                        userId: row.userId,
                        date: row.date,
                        score: row.score,
                        meme: row.meme
                    };
                });
                resolve(history);
            }
        });
    });

};

