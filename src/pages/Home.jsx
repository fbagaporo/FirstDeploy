import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';
import IMG_0631 from "../assets/IMG_0631.jpeg";
import { CardBody } from 'react-bootstrap';
import { Link } from "react-router-dom";

function Home() {

  const currentHour = new Date().getHours();
  let greeting;

  if (currentHour < 12) {
    greeting = "Good morning!";
  } else if (currentHour < 18) {
    greeting = "Good afternoon!";
  } else { 
    greeting = "Good evening!";
  }

  return (
    <div className="text-center mt-5">
      <Container className="mt-5">
        <Row className="align-items-center justify-content-center text-center g-5 flex-wrap">
          <Col
            xs={12}
            md="auto"
            className="d-flex justify-content-center"
          >
            <Image
              src={IMG_0631}
              fluid
              alt="Faith"
              style={{
                width: "400px",
                height: "400px",
                objectFit: "cover",
                borderRadius: "12px",
              }}
            />
          </Col>

          <Col
            xs={12}
            md="auto"
            className="d-flex justify-content-center"
          >
            <Card
              style={{
                width: "40rem",
                minHeight: "400px",
                backgroundColor: "#DDF8E8",
                borderWidth: "0px",
                textAlign: "center",
                borderRadius: "12px",
              }}
            >
              <CardBody
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "100%",
                }}
              >
                <h1 className="fw-bold mb-3" style={{ color: "#e7609a", fontFamily: "Georgia, serif", fontSize: "50px" }}>
                  {greeting}
                </h1>
                <br /><br />

                <h2 
                  className="text-black fw-bold px-5" 
                  style = {{ fontFamily: "Helvetica, sans-serif" }}>
                  Welcome to my digital space.
                </h2>

                <h5 
                  className="text-BLACK fw-semibold px-3 mt-3" 
                  style = {{fontFamily: "Helvetica, sans-serif" }}>
                  My name is Faith Bagaporo, and I am a BSIT student at Naga College Foundation.
                </h5>
              </CardBody>
            </Card>
          </Col>
        </Row>

        <Row className="justify-content-center g-4 mt-5">
          <Col
            lg={4}
            md={6}
            sm={12}
            className="d-flex justify-content-center"
          >
            <Button
              as={Link}
              to="/about"
              style={{
                width: "100%",
                maxWidth: "300px",
                padding: "12px 25px",
                border: "none",
                borderRadius: "8px",
                fontWeight: "bold",
                fontSize: "18px",
                cursor: "pointer",
                backgroundColor: "#E7609A",
                color: "white",
                textDecoration: "none",
                textAlign: "center",
              }}
            >
              Learn More About Me
            </Button>
          </Col>

          <Col
            lg={4}
            md={6}
            sm={12}
            className="d-flex justify-content-center"
          >
            <Button
              as={Link}
              to="/contact"
              style={{
                width: "100%",
                maxWidth: "300px",
                padding: "12px 25px",
                border: "none",
                borderRadius: "8px",
                fontWeight: "bold",
                fontSize: "18px",
                cursor: "pointer",
                backgroundColor: "#E7609A",
                color: "white",
                textDecoration: "none",
                textAlign: "center",
              }}
            >
              Get In Touch With Me
            </Button>
          </Col>
        </Row>
      </Container>
      <br />
      <br />
    </div>
  );
}

export default Home;