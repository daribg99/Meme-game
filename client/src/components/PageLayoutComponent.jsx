import { Header } from "./Header";
import { Modal, Button, Form, Image, Row } from 'react-bootstrap';
import API from '../API.js';
import { useEffect, useState } from "react";

function TableCaptions(props) {
    const [show, setShow] = useState(false);
    const [modalBody, setModalBody] = useState('');
    const [selectedCaption, setSelectedCaption] = useState(null); // Stato per tenere traccia della caption selezionata
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const [modalShow, setModalShow] = useState(false);
    const [round, setRound] = useState(1);
    const [timeLeft, setTimeLeft] = useState(30);
    const [isTimerActive, setIsTimerActive] = useState(true);
    const [points, setPoints] = useState(0);
    const [captionSelected, setCaptionSelected] = useState([]);


    useEffect(() => {
        if (!isTimerActive) return;
        if (timeLeft === 0) {
            setModalBody("Time's up! You didn't choose a caption in time. 0 points");
            // setSelectedCaption(caption); // TODO imposta una caption
            setModalShow(true);
            return;
        }

        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);

        return () => clearTimeout(timer); // Clean up the timer on component unmount or when timeLeft changes
    }, [timeLeft, isTimerActive]);

    const handleButtonClick = async (meme, caption) => {
        setIsTimerActive(false); // disable timer
        try {
            const isAssociated = await API.isCaptionAssociatedToMeme(meme.id, caption.id); // check if caption is associated to meme
            if (isAssociated) { // if right caption
                if (props.loggedIn) { // if user is logged in
                    setPoints(prevPoints => prevPoints + 5); // add 5 points to the total
                    //setCaptionSelected([...captionSelected, caption]); // TODO
                    setModalBody("Good job! It's correct! You got 5 points!");
                } else {
                    setModalBody("Good job! It's correct! You got 5 points!");
                }
            } else { // se la risposta non è corretta       
                const correctCaption = await API.getCaptionByIdMeme(meme.id); // qua ho tutte le captions corrette
                // le captions corrette sono 2 tra quelle giuste totali
                const idCaptionGameRound = props.captions.map(c => c.id);
                const correctCaptionsFiltered = correctCaption.filter(caption => idCaptionGameRound.includes(caption.id));
                setModalBody("Not so good...incorrect caption. 0 points. The right caption was: " + correctCaptionsFiltered.map(c => c.text).join(" "));
            }
            setSelectedCaption(caption); // Imposta la caption selezionata
        } catch (error) {
            setModalBody("Error during fetch of captions");
            console.error("Error during fetch of captions", error);
        }
        await API.restoreAllMemes(); // restore all memes


        setModalShow(true); // show modal
    };

    return (
        <>
            <MyVerticallyCenteredModal
                loggedIn={props.loggedIn}
                round={round}
                setIsTimerActive={setIsTimerActive}
                setTimeLeft={setTimeLeft}
                setSelectedCaption={setSelectedCaption}
                setShouldRefresh={props.setShouldRefresh}
                show={modalShow}
                setPoints={setPoints}
                setRound={setRound}
                onHide={() => setModalShow(false)}
                modalBody={modalBody} // Passa modalBody come prop
                points={points} // Passa i punti come prop
            />
            <div>
                <h4>Time left: {timeLeft} seconds</h4>
            </div>
            <h2>Choose a caption</h2>
            {props.captions.map((caption) => (
                <Row key={caption.id}>
                    <Button
                        variant="primary"
                        onClick={() => handleButtonClick(props.meme, caption)}
                        disabled={selectedCaption !== null} // Disabilita il pulsante se è stata selezionata una caption
                    >
                        {caption.text}
                    </Button>
                </Row>
            ))}
        </>
    );
}

function MyVerticallyCenteredModal(props) {
    const handlePlayAnotherGame = () => {
        console.log("Round: " + props.round);
        if (props.loggedIn) {
            if (props.round === 3) { // Se il round è 3 (ultimo round)
                props.setPoints(0); // Resetta i punti
                props.setRound(1); // Resetta il round
            } else {
                props.setRound(prev => prev + 1); // Incrementa il round
            }
        } else {
            props.setRound(1);
            props.setPoints(0);
        }
        props.setShouldRefresh(prev => !prev); // Cambia lo stato per attivare il useEffect nel componente genitore
        props.setTimeLeft(30); // Resetta il timer
        props.setSelectedCaption(null); // Resetta la caption selezionata
        props.setIsTimerActive(true); // Riattiva il timer
        props.onHide();
    };
    return (
        <Modal
            show={props.show}
            onHide={props.onHide}
            size="lg"
            aria-labelledby="contained-modal-title-vcenter"
            centered
        >
            <Modal.Header closeButton>
                <Modal.Title id="contained-modal-title-vcenter">
                    Result
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <h4>{props.modalBody}</h4> {/* Visualizza il testo del modale in base a modalBody */}
                {props.loggedIn && <h5>Current Points: {props.points}</h5>} {/* Visualizza i punti attuali */}
            </Modal.Body>
            <Modal.Footer>
                {(props.loggedIn && props.round !== 3) ? (<Button onClick={handlePlayAnotherGame}>Next Round</Button>) :
                    (<Button onClick={handlePlayAnotherGame}>Play Another Game</Button>)}

                <Button onClick={props.onHide}>Close</Button>
            </Modal.Footer>
        </Modal>
    );
}

export function Game(props) {
    return (
        <>
            <Header loggedIn={props.loggedIn} />
            <Image
                src={`http://localhost:3001/public/images/${props.meme.image}`}
                rounded
                alt="Meme"
                onError={(e) => console.error('Image not found:', props.meme.image, e)}
            />
            <TableCaptions loggedIn={props.loggedIn} setShouldRefresh={props.setShouldRefresh} meme={props.meme} captions={props.captions} />
        </>
    );
}