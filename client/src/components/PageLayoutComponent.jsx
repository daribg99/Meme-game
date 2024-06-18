import { Header } from "./Header";
import { Button, Form, Image, Row } from 'react-bootstrap'
import API from '../API.js';
import { useEffect, useState } from "react";


function TableCaptions(props){
    
    const handleButtonClick = (meme,caption) => {
        console.log("l'id della caption è:" + caption.id);
        console.log("l'id del meme è:" + meme.id);
        try{
            if(API.isCaptionAssociatedToMeme(meme.id, caption.id)===true){
                console.log("Correct caption");
            }
        } catch (error) {
            console.error("Error during fetch of captions", error);
        }
    }
    return (
        <>
        <h2>Choose a caption</h2>
        {props.captions.map(caption =><Row><Button key={caption.id} variant="primary" onClick={()=>handleButtonClick(props.meme,caption)}>{caption.text}</Button></Row>)}
        </>
    )
}
export function Game(props){
    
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
    )
}

