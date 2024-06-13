import { Meme, Caption, Association } from './MCAModels.mjs';
import {dbMeme} from './db.mjs';


// Funzione per ottenere 7 meme casuali e non ancora usati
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
        const sql = 'SELECT * FROM association WHERE IdMeme = ? AND IdCaption = ?';
        dbMeme.get(sql, [idMeme, idCaption], (err, row) => {
            if (err) {
                reject(err);
            } else {
                resolve(row !== undefined);
            }
        });
    });
}

// Funzione per recuperare 7 caption, 5 casuali e 2 associate a un meme
export const getSevenCaptions = (idMeme) => {
    return new Promise((resolve, reject) => {
        const captions = [];
        // Estraggo tutte le caption associate al meme
        const sql = 'SELECT * FROM association WHERE IdMeme = ? ORDER BY RANDOM() LIMIT 2';
        // Estraggo 2 meme tra quelli associati
        dbMeme.all(sql, [idMeme], (err, rows) => {
            if (err) {
                reject(err);
            } else {
                captions.push(...rows.map(row => new Caption(row.IdCaption, row.Text)));
                // Estraggo altre 5 captions escludendo quelle associate
                const sql = 'SELECT * FROM caption WHERE id NOT IN (SELECT IdCaption FROM association WHERE IdMeme = ?) ORDER BY RANDOM() LIMIT 5';
                dbMeme.all(sql, [idMeme], (err, rows) => {
                    if (err) {
                        reject(err);
                    } else {
                        captions.push(...rows.map(row => new Caption(row.id, row.text)));
                        resolve(captions);
                    }
                });
            }
        });
    });
}