import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { LoginButton, LogoutButton } from './AuthComponents';

export function Menu(props) {
    const navigate = useNavigate();

    function handleClick() {
        navigate('/menu/game');
    }

    return (
        <div align="center" className="button-play" >
            <Button onClick={handleClick} style={{
                    backgroundColor: '#dd3a3a', // rosso 
                    borderColor: '#87CEEB',
                    width: '200px',
                    height: '80px',
                    fontSize: '1.5rem',
                    transition: 'transform 0.3s ease', // Aggiunta di transizione
                    borderRadius: '10px'
                }}
                onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.1)'; // Ingrandisce il bottone
                }}
                onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)'; // Riporta il bottone alla dimensione originale
                }}>Play game</Button>
            
        </div>
    );
}

/*
{props.loggedIn && (
                <Button onClick={() => navigate('/menu/history')} className="btn-lg btn-outline-primary mb-3">History</Button>
            )}
            {props.loggedIn ? (
                <LogoutButton logout={props.logout} />
            ) : (
                <LoginButton />
            )}
*/