import { Form, Button, Container, Row, Col, Card } from "react-bootstrap";
import loc from "../assets/loc.png";
import call from "../assets/call.png";
import mail from "../assets/mail.png";
import { useState } from "react";

function Contact() {
  
  const buttonStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    width: "150px",
    justifyContent: "flex-start",
  };


  const [showNotif, setShowNotif] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [errorMsg, setErrorMsg] = useState("");

  const handleSend = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please fill out all fields before sending a message.");
    
     setTimeout(() => {
      setErrorMsg("");
    }, 3000);      
      
      
    return;
    }

    setErrorMsg("");

    setShowNotif(true);
    setTimeout(() => setShowNotif(false), 3000);

    setName("");
    setEmail("");
    setMessage("");
  };

  return (

    <Container className="mt-5">
      <Row className="g-4 align-items-start">
        <Col xs={12} md={5} lg={4}>
          <Card
            style={{
              backgroundColor: "#e7609b6c",
              padding: "25px",
              borderRadius: "15px",
              border: "none",
            }}
          >
            <Card.Body className="text-white">
              <Card.Title className="fw-bold mb-4 fs-3">Our Contacts</Card.Title>
              
              <div className="d-flex flex-column flex-sm-row align-items-start fw-bold mb-4">
                <img
                  src={mail}
                  alt="mail"
                  style={{ width: "35px", opacity: "0.9", flexShrink: 0, marginBottom: "5px" }}
                />
                <Card.Text
                  className="mb-0 ms-sm-3"
                  style={{ wordBreak: "break-word" }}
                >
                  faithbagaporo071@gmail.com
                </Card.Text>
              </div>

              <div className="d-flex flex-column flex-sm-row align-items-start fw-bold mb-4">
                <img
                  src={call}
                  alt="Call"
                  style={{ width: "35px", opacity: "0.9", flexShrink: 0, marginBottom: "5px" }}
                />
                <Card.Text className="mb-0 ms-sm-3" style={{ wordBreak: "break-word" }}>
                  0905 615 8909
                </Card.Text>
              </div>

              <div className="d-flex flex-column flex-sm-row align-items-start fw-bold mb-4">
                <img
                  src={loc}
                  alt="Location"
                  style={{ width: "35px", opacity: "0.9", flexShrink: 0, marginBottom: "5px" }}
                />
                <Card.Text className="mb-0 ms-sm-3" style={{ wordBreak: "break-word" }}>
                  Ayugan Ocampo, Camarines Sur
                </Card.Text>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} md={5} lg={5} className="ms-auto">
          <Form>
            <Form.Group className="mb-3 text-black" controlId="formName">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3 text-black" controlId="formEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3 text-black" controlId="formMessage">
              <Form.Label>Message</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </Form.Group>

            <Button
              onClick={handleSend}
              style={{
                backgroundColor: "#E7609A",
                cursor: "pointer",
                padding: "7px 20px",
                border: "none",
                borderRadius: "8px",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              <a className="text-decoration-none fw-bold text-white">
                Send a Message!
              </a>
            </Button>
          </Form>

          <br />
          {showNotif && (
            <div
              style={{
                background: "#E7609A",
                padding: "12px 18px",
                borderRadius: "8px",
                color: "white",
                marginBottom: "15px",
                textAlign: "center",
                fontWeight: "bold",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.51)",
                animation: "fadeIn 0.3s ease"
              }}
            >
              Your message has been sent!
            </div>
          )}

          {errorMsg && (
            <div
              style={{
                background: "#fb0000ff",
                padding: "12px 18px",
                borderRadius: "8px",
                color: "white",
                marginBottom: "15px",
                textAlign: "center",
                fontWeight: "bold",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.51)",
                animation: "fadeIn 0.3s ease"
              }}
            >
              {errorMsg}
            </div>
          )}
        </Col>
      </Row>
      <br />
    </Container>
  );
}

export default Contact;