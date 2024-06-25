import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import API from '../API.js';

export function Menu(props) {
    const navigate = useNavigate();

    async function  handleClick() {
        await API.restoreAllMemes();
        props.setShouldRefresh(prev => !prev);
        navigate('/menu/game');
    }

    return (
        <div align="center" className="button-play" >
            <Button onClick={handleClick} style={{
                    backgroundColor: '#dd3a3a',  
                    borderColor: '#87CEEB',
                    width: '200px',
                    height: '80px',
                    fontSize: '1.5rem',
                    transition: 'transform 0.3s ease', // add transition to the button
                    borderRadius: '10px',
                    cursor: "pointer"
                }}
                onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.1)'; // Zoom in the button
                }}
                onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)'; // Zoom out the button
                }}>Play game</Button>
            
        </div>
    );
}
