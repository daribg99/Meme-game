import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { LoginButton, LogoutButton } from './AuthComponents';

export function Menu(props) {
    const navigate = useNavigate();

    function handleClick() {
        navigate('/menu/game');
    }

    return (
        <div className="d-flex flex-column align-items-center justify-content-center">
            <h1>Welcome to What do you meme</h1>
            <Button onClick={handleClick} className="btn-lg btn-primary mb-3">Play a game</Button>
            {props.loggedIn && (
                <Button onClick={() => navigate('/menu/history')} className="btn-lg btn-outline-primary mb-3">History</Button>
            )}
            {props.loggedIn ? (
                <LogoutButton logout={props.logout} />
            ) : (
                <LoginButton />
            )}
        </div>
    );
}