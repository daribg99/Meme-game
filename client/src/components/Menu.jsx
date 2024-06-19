import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export function Menu(props){
    const navigate = useNavigate();
    function handleClick(){
        navigate('/menu/game');
    }
    return(
        <>
        <h1>Menu</h1>
        <Button onClick={handleClick}>Play a game</Button>
        {props.loggedIn && <Button>History</Button>}
        </>
    )
}