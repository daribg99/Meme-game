import { Button, Col, Container, Row } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";
import { LogoutButton, LoginButton } from './AuthComponents';
  

export function Header(props){
    const navigate=useNavigate();
    
  return (
    <div align="center">
    <header className="header py-1 py-md-3 border-bottom bg-primary">
      <Container fluid className="gap-3 align-items-center">
        <div className="header-testo" >
        <Row className="align-items-center">
          <Col className="header-testo-logo d-flex" >
          <h1 className="text-white">What do you <span style={{ color: '#4f93ae', textShadow: '1px 1px black' }}>Meme</span>?</h1>          </Col>
          <Col xs="auto" className="d-flex align-items-center">
          {props.loggedIn && <Button className="button-menu" onClick={()=>navigate('/menu')}>Menu</Button>}
          </Col>
          <Col xs="auto" className="d-flex align-items-center">
          {props.loggedIn && <Button onClick={()=>navigate('/menu/history')} className="button-menu">History</Button>}
          </Col>
          <Col xs="auto" className="header-button d-flex">
            {props.loggedIn ? <LogoutButton logout={props.logout} /> : <LoginButton />}
          </Col>
          
          
        </Row>
        </div>
      </Container>
    </header>
    </div>
  );

      
    
}