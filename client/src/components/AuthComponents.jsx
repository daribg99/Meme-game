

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
    <>
    <Container className='loginForm'>
   <Row> <h1>Welcome to What do you Meme</h1></Row>
    <Row className="mt-5 justify-content-center">
      <Col md={4} className="text-center">
        <h1 className="pb-3">Login</h1>
        <Form onSubmit={handleSubmit}>
          <Alert
            dismissible
            show={show}
            onClose={() => setShow(false)}
            variant="danger"
          >
            {errorMessage}
          </Alert>
          <Form.Group className="mb-3" controlId="username">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={username}
              placeholder="Example: john.doe@polito.it"
              onChange={(ev) => setUsername(ev.target.value)}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="password">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              value={password}
              placeholder="Enter the password."
              onChange={(ev) => setPassword(ev.target.value)}
              required
              minLength={6}
            />
          </Form.Group>
          <Button className="mt-3" type="submit">Login</Button>
        </Form>
        <Button onClick={()=>navigate('/menu')}>Do you not have an account? Play without login! </Button>
      </Col>
    </Row>
    </Container>
    </>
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
    <Button variant="outline-light" onClick={handleClick}>Logout</Button>
  )
}

LogoutButton.propTypes = {
  logout: PropTypes.func
}

function LoginButton() {
  const navigate = useNavigate();
  return (
    <Button variant="outline-light" onClick={() => navigate('/')}>Login</Button>
  )
}

export { LoginForm, LogoutButton, LoginButton };

