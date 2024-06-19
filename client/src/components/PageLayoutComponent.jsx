import { Header } from "./Header";
import { Modal, Button, Form, Image, Row } from 'react-bootstrap';
import API from '../API.js';
import { useEffect, useState } from "react";

function TableCaptions(props) {
    const [show, setShow] = useState(false);
    const [modalBody, setModalBody] = useState('');
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const [modalShow, setModalShow] = useState(false);

    const [timeLeft, setTimeLeft] = useState(30);
    const [isTimerActive, setIsTimerActive] = useState(true);

  
    useEffect(() => {
        if (!isTimerActive) return;
        if (timeLeft === 0) {
          setModalBody("Time's up! You didn't choose a caption in time.0 points");
          setModalShow(true);
          return;
        }
    
        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    
        return () => clearTimeout(timer); // Clean up the timer on component unmount or when timeLeft changes
      }, [timeLeft, isTimerActive]);

    const handleButtonClick = async (meme, caption) => {
        setIsTimerActive(false);
        try {
            const isAssociated = await API.isCaptionAssociatedToMeme(meme.id, caption.id);
            if (isAssociated) {
                setModalBody("Good job! It's correct! You got 5 points!");
            } else {
                setModalBody("Not so good...incorrect caption. 0 points.");
            }
        } catch (error) {
            setModalBody("Error during fetch of captions");
            console.error("Error during fetch of captions", error);
        }
        setModalShow(true);
    };

    return (
        <>
            <MyVerticallyCenteredModal setIsTimerActive={setIsTimerActive} setTimeLeft={setTimeLeft} setShouldRefresh={props.setShouldRefresh}
                show={modalShow}
                onHide={() => setModalShow(false)}
                modalBody={modalBody} // Passa modalBody come prop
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
        props.setShouldRefresh(prev => !prev); // Cambia lo stato per attivare il useEffect nel componente genitore
        props.setTimeLeft(30); // Resetta il timer
        props.setIsTimerActive(true); // Riattiva il timer
        props.onHide();
      };
    return (
        <Modal
            {...props}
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
            </Modal.Body>
            <Modal.Footer>
            <Button onClick={handlePlayAnotherGame}>Play Another Game</Button>                <Button onClick={props.onHide}>Close</Button>
            </Modal.Footer>
        </Modal>
    );
}

export function Game(props) {
    return (
        <>
            <Header />
            <Image
                src={`http://localhost:3001/public/images/${props.meme.image}`}
                rounded
                alt="Meme"
                onError={(e) => console.error('Image not found:', props.meme.image, e)}
            />
            <TableCaptions setShouldRefresh={props.setShouldRefresh} meme={props.meme} captions={props.captions} />
        </>
    );
}