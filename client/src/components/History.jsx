import { Tab, Table } from "react-bootstrap";
import { useEffect, useState } from "react";
import { Image } from "react-bootstrap";
import API from '../API.js';
import { Header } from "./Header.jsx";

export function History(props) {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        async function fetchHistory() {
            const userHistory = await API.getHistory(props.user.id);
            setHistory(userHistory);
        }
        fetchHistory();
    }, [props.user.id]);

    const groupByGameId = (history) => {
        const grouped = {};
        history.forEach((round) => {
            if (!grouped[round.gameId]) {
                grouped[round.gameId] = {
                    rounds: [],
                    totalScore: 0
                };
            }
            grouped[round.gameId].rounds.push(round);
            grouped[round.gameId].totalScore += round.score; // Aggiungi il punteggio di ogni round al punteggio totale del gioco
        });
        return grouped;
    };

    const groupedHistory = groupByGameId(history);

    return (
        <>
            <Header loggedIn={props.loggedIn} user={props.user} />
            <h1>This is your game's history {props.user ? props.user.name : null}</h1>
            {Object.keys(groupedHistory).map((gameId) => (
                <div key={gameId}>
                    <h2>Game: {gameId} - Total Score: {groupedHistory[gameId].totalScore}</h2> {/* Mostra il punteggio totale del gioco */}
                    <Table striped bordered hover>
                        <thead>
                            <tr>
                                <th>Round</th>
                                <th>Date</th>
                                <th>Score</th>
                                <th>Meme</th>
                            </tr>
                        </thead>
                        <tbody>
                            {groupedHistory[gameId].rounds.map((round, index) => (
                                <tr key={index}>
                                    <td>{round.roundId}</td>
                                    <td>{round.date}</td>
                                    <td>{round.score}</td>
                                    <td>
                                        <Image
                                            src={`http://localhost:3001/public/images/${round.meme}`}
                                            rounded
                                            alt="Meme"
                                            onError={(e) => console.error('Image not found:', round.meme, e)}
                                            style={{ width: '100px', height: '100px' }}
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>
            ))}
        </>
    );
}