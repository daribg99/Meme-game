import { useState } from "react";
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';
import {
    MDBBtn,
    MDBContainer,
    MDBRow,
    MDBCol,
    MDBInput
} from 'mdb-react-ui-kit';
import { Button } from 'react-bootstrap';

function LoginForm(props) {
    const navigate = useNavigate(); // Inizializza l'hook useNavigate

    const handleSubmit = (event) => {
        event.preventDefault(); // Previeni il comportamento predefinito del form
        navigate('/memes'); // Reindirizza alla route /play
    };

    return (
        <MDBContainer className="loginForm">
            <MDBRow>
                <MDBCol col='6' className="mb-5">
                    <div className="d-flex flex-column ms-5">
                        <div className="text-center">
                            <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/lotus.webp"
                                style={{ width: '190px' }} alt="logo" />
                            <h1 className="mt-1 mb-5 pb-1">Welcome to What do You Meme!</h1>
                        </div>
                        <p>Please login to your account</p>
                        <form onSubmit={handleSubmit}>
                            <MDBInput wrapperClass='mb-4' label='Username' id='form1' type='email' />
                            <MDBInput wrapperClass='mb-4' label='Password' id='form2' type='password' />
                            
                            {/* Spazio visivo tra il form e il pulsante */}
                            <div style={{ height: '10px' }}></div>
                            
                            <div className="text-center pt-1 mb-6 pb-1">
                                <MDBBtn type="submit" className="mb-4 w-100 gradient-custom-2" style={{
                                    padding: '5px 10px',  // Regola il padding per rendere il pulsante più piccolo
                                    border: '1px solid #000',  // Regola lo spessore della cornice
                                    borderRadius: '5px',  // Regola gli angoli arrotondati, se necessario
                                    fontSize: '14px'  // Regola la dimensione del font, se necessario
                                }}>Sign in</MDBBtn>
                            </div>
                        </form>
                        
                        {/* Spazio visivo tra il pulsante e il link */}
                        <div style={{ height: '20px' }}></div>
                        
                        <div className="d-flex flex-row align-items-center justify-content-center pb-4 mb-4">
                            <MDBBtn outline className='mx-2 mb-0' color='danger' onClick={handleSubmit}>
                                Do not have an account? Play without login!
                            </MDBBtn>
                        </div>
                    </div>
                </MDBCol>
            </MDBRow>
        </MDBContainer>
    );
}
function LogoutButton(props) {
    return (
      <Button className="button" variant="outline-light" onClick={props.logout}>Logout</Button>
    )
  }

  function LoginButton() {
    const navigate = useNavigate();
    return (
      <Button className="button" variant="outline-light" onClick={()=> navigate('/')}>Login</Button>
    )
  }

export { LoginForm,LoginButton,LogoutButton };