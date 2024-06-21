import { Button, Col, Container, Row } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";
import '../App.css'
import { LogoutButton, LoginButton } from './AuthComponents';
  

export function Header(props){
    const navigate=useNavigate();
    
  return (
    <header className="header py-1 py-md-3 border-bottom bg-primary">
      <Container fluid className="gap-3 align-items-center">
        <Row className="align-items-center">
          <Col xs={8} md={10}>
            <h1 className="text-white">What do you Meme?</h1>
          </Col>
          <Col xs={4} md={2} className="text-end">
            {props.loggedIn ? <LogoutButton logout={props.logout} /> : <LoginButton />}
          </Col>
          <Col>
          {props.loggedIn && <Button >History</Button>}
          </Col>
          <Col>
          {props.loggedIn && <Button onClick={()=>navigate('/menu')}>Menu</Button>}
          </Col>
        </Row>
      </Container>
    </header>
  );

      
    
}