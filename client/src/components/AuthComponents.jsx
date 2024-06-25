

import { useState } from 'react';
import { Alert, Button, Col, Container, Form, Row } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import PropTypes from "prop-types";

function LoginForm(props) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const credentials = { username, password };

    props.login(credentials)
      .then(() => navigate("/menu"))
      .catch((err) => {
        if (err.message === "Unauthorized")
          setErrorMessage("Invalid username and/or password");
        else
          setErrorMessage(err.message);
        setShow(true);
      });
  };

  return (
    <div className="login-form">
      <Container className='loginForm'>
        <Row>
          <Col>
            <h1 style={{ textAlign: "center", color: "#fff" }}>Login</h1>
            <Form onSubmit={handleSubmit}>
              <Alert
                style={{ textAlign: "center" }}
                show={show}
                onClose={() => setShow(false)}
                variant="danger"
              >
                {errorMessage}
              </Alert>
              <Form.Group style={{ textAlign: "center" }} className="mb-3" controlId="username">

                <Form.Control
                  style={{ width: "70%", border: "0px", height: "30px", borderRadius: "10px", fontSize: "15px", textAlign: "left", padding: "5px" }}
                  type="email"
                  value={username}
                  placeholder="Email address"
                  onChange={(ev) => setUsername(ev.target.value)}
                  required
                />
              </Form.Group>
              <Form.Group style={{ textAlign: "center" }} className="mb-3" controlId="password">
                <br></br>
                <Form.Control
                  style={{ width: "70%", border: "0px", height: "30px", borderRadius: "10px", fontSize: "15px", textAlign: "left", padding: "5px" }}

                  type="password"
                  value={password}
                  placeholder="Password"
                  onChange={(ev) => setPassword(ev.target.value)}
                  required
                  minLength={6}
                />
              </Form.Group>
              <div align="center" padding="30px">
                <br></br>
                <Button style={{ cursor: "pointer" }} className="button-form " type="submit">Login</Button>
              </div>
            </Form>
            <div align="center">
              <br></br>
              <p style={{ color: "#fff", cursor: "pointer" }} onClick={() => navigate('/menu')}>
                <u>Do you not have an account? Play without login!</u>
              </p>        
            </div>
          </Col>
        </Row>
      </Container>
    </div>

  )
}

LoginForm.propTypes = {
  login: PropTypes.func,
}

function LogoutButton(props) {
  const navigate = useNavigate();
  const handleClick = () => {
    props.logout()
      .then(() => navigate('/'))
      .catch((err) => console.error(err));
  }
  return (
    <Button style={{ cursor: "pointer" }} variant="outline-light" className="button-menu " onClick={handleClick}>Logout</Button>
  )
}

LogoutButton.propTypes = {
  logout: PropTypes.func
}

function LoginButton() {
  const navigate = useNavigate();
  return (
    <Button style={{ cursor: "pointer" }} variant="outline-light" className="button-menu" onClick={() => navigate('/')}>Login</Button>
  )
}

export { LoginForm, LogoutButton, LoginButton };

