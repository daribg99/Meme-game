import { Button, Col, Container, Row } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";
import { LogoutButton, LoginButton } from './AuthComponents';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

export function Header(props){
    const navigate=useNavigate();
  /*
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
  */
 return(
  
  <>
  <div style={{backgroundColor:"#264654", padding:"10px",color:"#ffffff",width:"100%"}}>
  <table width="100%" style={{paddingRight:"20px"}}>
    <tbody>
    <tr width="100%">
      <td width="70%"><h1 className="text-white">What do you <span style={{ color: '#dd3a3a', textShadow: '1px 1px black' }}>Meme</span>?</h1></td>
      <td width="10%">{props.loggedIn && <Button style={{cursor:"pointer"}} className="button-menu" onClick={()=>navigate('/menu')}>Menu</Button>}</td>
      <td width="10%">{props.loggedIn && <Button style={{cursor:"pointer"}} onClick={()=>navigate('/menu/history')} className="button-menu">Profile</Button>}</td>
      <td width="10%">{props.loggedIn ? <LogoutButton logout={props.logout} /> : <LoginButton />}</td>
    </tr>
    </tbody>
    </table>
  </div>
  </>
  
 
 )
  

  
   


      
    
}