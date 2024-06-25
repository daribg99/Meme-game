import { Button, Col, Container, Row } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";
import { LogoutButton, LoginButton } from './AuthComponents';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

export function Header(props){
    const navigate=useNavigate();
    const location = useLocation();
    const path=location.pathname;
    const flagNull = path==='/';
    const flagLogin = props.loggedIn;
    const flagLogout = !props.loggedIn;
 return(
  
  <>
  <div style={{backgroundColor:"#264654", padding:"10px",color:"#ffffff",width:"100%"}}>
  <table width="100%" style={{paddingRight:"20px"}}>
    <tbody>
    <tr width="100%">
      <td width="70%"><h1 className="text-white">What do you <span style={{ color: '#dd3a3a', textShadow: '1px 1px black' }}>Meme</span>?</h1></td>
      <td width="10%">{props.loggedIn && <Button style={{cursor:"pointer"}} className="button-menu" onClick={()=>navigate('/menu')}>Menu</Button>}</td>
      <td width="10%">{props.loggedIn && <Button style={{cursor:"pointer"}} onClick={()=>navigate('/menu/history')} className="button-menu">Profile</Button>}</td>
      <td width="10%">{ path==='/' ? null :( props.loggedIn ? <LogoutButton logout={props.logout} /> : <LoginButton />)}</td>        </tr>
    </tbody>
    </table>
  </div>
  </>
  
 
 )
  

  
   


      
    
}