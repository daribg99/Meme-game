import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { LoginButton,LogoutButton } from './AuthComponents';
export function Menu(props){
    
    const navigate = useNavigate();
    function handleClick(){
        navigate('/menu/game');
    }
    console.log("Stato dell'utente"+ props.loggedIn);
    return(
        <>
        <h1>Welcome to What do you meme</h1>
        <Button onClick={handleClick}>Play a game</Button>
        {props.loggedIn && <Button onClick={()=>navigate('/menu/history')}>History</Button>}
        {props.loggedIn ? <LogoutButton logout={props.logout}/> : <LoginButton />}
        </>
    )
}