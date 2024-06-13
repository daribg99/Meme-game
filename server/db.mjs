import sqlite from 'sqlite3';


export const dbMeme = new sqlite.Database('dbMeme.db', (err) => {
    if (err){
        throw err;
    }
});