import { Header } from "./Header";
import { Modal, Button, Form, Image, Row } from 'react-bootstrap';
import API from '../API.js';
import { useEffect, useState } from "react";
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { Table } from 'react-bootstrap';
import ProgressBar from 'react-bootstrap/ProgressBar';

function TableCaptions(props) {
    const [modalBody, setModalBody] = useState('');
    const [selectedCaption, setSelectedCaption] = useState(null);
    const [modalShow, setModalShow] = useState(false);
    const [round, setRound] = useState(1);
    const [timeLeft, setTimeLeft] = useState(30);
    const [isTimerActive, setIsTimerActive] = useState(true);
    const [points, setPoints] = useState(0);
    const [historyRound, setHistoryRound] = useState([]);
    const [filteredRounds, setFilteredRounds] = useState([]);
    const [correctCaption, setCorrectCaption] = useState([]);


    useEffect(() => {
        const timerFunction = async () => {
            if (!isTimerActive) return;
            if (timeLeft === 0) {
                setSelectedCaption(1); // disable all buttons
                const correctCaption = await API.getCaptionByIdMeme(props.meme.id); // all correct captions
                const idCaptionGameRound = props.captions.map(c => c.id);
                const correctCaptionsFiltered = correctCaption.filter(caption => idCaptionGameRound.includes(caption.id));
                setCorrectCaption(correctCaptionsFiltered); // correct captions for the game round
                setModalBody(`Time's up: 0 points. The right caption was:`);
                const roundSave = {
                    roundId: round,
                    userId: props.user ? props.user.id : null,
                    date: dayjs().format('YYYY-MM-DD'),
                    points: 0,
                    meme: props.meme,
                    text: "Time's up!"
                };
                const updatedHistoryRound = [...historyRound, roundSave];
                setHistoryRound(updatedHistoryRound);
                if (props.loggedIn && round === 3) {
                    await registerRounds(updatedHistoryRound);
                    setFilteredRounds(historyRound.filter(round => round.points === 5));
                }
                setModalShow(true);
                return;
            }

            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            console.log("time left", timeLeft);
            props.setTimeLeftGame(timeLeft);

            return () => clearTimeout(timer); // Clean up the timer on component unmount or when timeLeft changes
        }; timerFunction();
    }, [timeLeft, isTimerActive]);

    const handleButtonClick = async (meme, caption) => {
        setSelectedCaption(caption.id);
        setIsTimerActive(false); // disable timer
        try {
            const isAssociated = await API.isCaptionAssociatedToMeme(meme.id, caption.id); // check if caption is associated to meme
            const pointsToAdd = isAssociated ? 5 : 0;

            const roundSave = {
                roundId: round,
                userId: props.user ? props.user.id : null,
                date: dayjs().format('YYYY-MM-DD'),
                points: pointsToAdd,
                meme: meme,
                text: caption.text
            };

            const updatedHistory = [...historyRound, roundSave];

            if (props.loggedIn && updatedHistory.length === 3) {
                await registerRounds(updatedHistory);
                setFilteredRounds(updatedHistory.filter(round => round.points === 5));
            } else {
                setHistoryRound(updatedHistory);
            }

            setPoints(prevPoints => prevPoints + pointsToAdd);
            setModalBody(isAssociated ? "Good job! It's correct! You got 5 points!" : "Not so good...incorrect caption. 0 points.");

            if (!isAssociated) {
                const correctCaptionVar = await API.getCaptionByIdMeme(meme.id);
                const idCaptionGameRound = props.captions.map(c => c.id);
                const correctCaptionsFiltered = correctCaptionVar.filter(caption => idCaptionGameRound.includes(caption.id));
                setCorrectCaption(correctCaptionsFiltered);
                setModalBody(`Not so good...incorrect caption. 0 points. The right caption was:`);
            }

        } catch (error) {
            setModalBody("Error during fetch of captions");
        }
        setModalShow(true);
    };

    const registerRounds = async (rounds) => {
        for (let i = 0; i < rounds.length; i++) {
            const round = rounds[i];
            await API.registerRound(round.roundId, round.userId, round.date, round.points, round.meme);
        }
    };

    return (
        <>
            <MyVerticallyCenteredModal
                setCorrectCaption={setCorrectCaption}
                correctCaption={correctCaption}
                filteredRounds={filteredRounds}
                user={props.user}
                setHistoryRound={setHistoryRound}
                historyRound={historyRound}
                loggedIn={props.loggedIn}
                round={round}
                setIsTimerActive={setIsTimerActive}
                setTimeLeft={setTimeLeft}
                setSelectedCaption={setSelectedCaption}
                setShouldRefresh={props.setShouldRefresh}
                show={modalShow}
                setPoints={setPoints}
                setRound={setRound}
                meme={props.meme}
                onHide={() => setModalShow(false)}
                modalBody={modalBody}
                points={points}
            />
        
            <div >
                <div style={{ display: "flex" }}>
                    <div style={{ width: "50%" }}>
                        <div style={{ marginBottom: "10px" }}>
                            
                        </div>
                    </div>
                </div>
            </div>
            {props.captions.map((caption) => (
                <Row key={caption.id}>
                    <Button className="button-captions"
                        variant="primary"
                        onClick={() => handleButtonClick(props.meme, caption)}
                        disabled={selectedCaption !== null}
                    >
                        {caption.text}
                    </Button>
                </Row>
            ))}
        </>
    );
}

function MyVerticallyCenteredModal(props) {
    const navigate = useNavigate();
    const handlePlayAnotherGameOrRound = async () => {
        if (props.loggedIn) {
            if (props.round === 3) {
                props.setPoints(0);
                props.setRound(1);
                props.setHistoryRound([]);
                await API.restoreAllMemes();
            } else {
                props.setRound(prev => prev + 1);
            }
        } else {
            await API.restoreAllMemes();
            props.setRound(1);
            props.setPoints(0);
        }

        props.setShouldRefresh(prev => !prev);
        props.setTimeLeft(30);
        props.setSelectedCaption(null);
        props.setIsTimerActive(true);
        props.onHide();
        props.setCorrectCaption([]);
    };

    return (

        <Modal className="modale"
            show={props.show}
            onHide={props.onHide}
            size="lg"
            aria-labelledby="contained-modal-title-vcenter"
            centered
            backdrop="static"
            keyboard={false}
        >
            <Modal.Body>
                <h4>{props.modalBody}</h4>
                <div>
                    {props.correctCaption !== undefined && props.correctCaption.map((element, index) => (
                        <div key={index}>
                            <h4>{element.text}</h4>
                        </div>
                    ))}
                </div>
                {props.loggedIn && <h5>Current Points: {props.points}</h5>}
                {props.loggedIn && props.round === 3 && props.filteredRounds.length > 0 && (
                    <Table striped bordered hover align="center">
                        <thead>
                            <tr>
                                <th></th>
                                <th width="20px"></th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {props.filteredRounds.map((round, index) => (
                                <tr key={index}>
                                    <td>
                                        <Image
                                            src={`http://localhost:3001/public/images/${round.meme.image}`}
                                            rounded
                                            alt="Meme"
                                            onError={(e) => console.error('Image not found:', round.meme.image, e)}
                                            style={{ width: '100px', height: '100px' }}
                                        />
                                    </td>
                                    <td></td>
                                    <td align="left" >{round.text}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                )}
            </Modal.Body>
            <br></br>
            <Modal.Footer>
                {(props.loggedIn && props.round !== 3) ? (
                    <Button className="button-modal" onClick={handlePlayAnotherGameOrRound}>Next Round</Button>
                ) : (
                    <Button className="button-modal" onClick={handlePlayAnotherGameOrRound}>Play Another Game</Button>
                )}
                <Button className="button-modal" onClick={async () => { await API.restoreAllMemes(), props.setShouldRefresh(prev => !prev), navigate('/menu') }}>Back to menu</Button>
            </Modal.Footer>
        </Modal>
    );
}



export function Game(props) {
    const [timeLeftGame, setTimeLeftGame] = useState(30);
    
    return (
        <>
            <h1 style={{
                fontFamily: 'Arial, sans-serif',
                textAlign: 'center',
                color: timeLeftGame >= 20 ? '#00cc00' : timeLeftGame >= 10 ? '#d89821' : '#ff0000'
            }}>
                {timeLeftGame} seconds
            </h1>
            <h3 align="center">Choose a caption:</h3>
            <div className="game">
                 <div style={{ display: "flex", padding: "10px" }}>
                    <div style={{ width: "50%", marginRight: "20px" }}>
                        <div style={{ padding: "50px", marginBottom: "50px" }}>

                            <Image
                                src={`http://localhost:3001/public/images/${props.meme.image}`}
                                rounded
                                alt="Meme"
                                onError={(e) => console.error('Image not found:', props.meme.image, e)}
                                style={{ width: '400px', height: '300px', borderRadius: "10px" }}
                            /></div>
                    </div>
                    <div>
                        <div style={{ marginBottom: "10px" }}>
                            <TableCaptions setTimeLeftGame={setTimeLeftGame} user={props.user} loggedIn={props.loggedIn} setShouldRefresh={props.setShouldRefresh} meme={props.meme} captions={props.captions} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}