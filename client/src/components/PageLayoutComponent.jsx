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

    const handleButtonClick = async (meme, caption) => {
        try {
            const isAssociated = await API.isCaptionAssociatedToMeme(meme.id, caption.id);
            if (isAssociated) {
                setModalBody("Good job! It's correct!");
            } else {
                setModalBody("Non so good...incorrect caption");
            }
        } catch (error) {
            setModalBody("Error during fetch of captions");
            console.error("Error during fetch of captions", error);
        }
        setModalShow(true);
    };

    return (
        <>
            <MyVerticallyCenteredModal
                show={modalShow}
                onHide={() => setModalShow(false)}
                modalBody={modalBody} // Passa modalBody come prop
            />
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
                <Button onClick={props.onHide}>Play Another Game</Button>
                <Button onClick={props.onHide}>Close</Button>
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
            <TableCaptions meme={props.meme} captions={props.captions} />
        </>
    );
}