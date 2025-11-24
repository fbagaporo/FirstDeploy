import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function Home() {
  return (
    <div className="text-center mt-5">
      <Container className="mt-5">
        <Row className="justify-content-center g-4 mb-4">
          <Col xs={12} md={6} lg={5} className="d-flex justify-content-center">
            <Card
              style={{
                width: "100%",
                minHeight: "400px",
                backgroundColor: "#e7609b6c",
                textAlign: "center",
                borderRadius: "12px",
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              <Card.Body
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "100%",
                }}
              >
                <h1 className="text-black fw-bold px-3" style={{ fontSize: "30px", fontFamily: "Lucida Console, monospace" }}>About Me</h1>
                <p className="text-black fw-bold px-3 mt-3" style={{ fontSize: "17px", fontFamily: "Helvetica, sans-serif" }}>
                  I am Faith Bagaporo, a Bachelor of Science in Information Technology student 
                  at Naga College Foundation with a passion for web development, digital design, and video editing. I value organization, adaptability, and continuous learning, and I aim to apply my skills to create innovative and efficient technological solutions.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="justify-content-center g-4">
          <Col xs={12} md={6} lg={3} className="d-flex justify-content-center">
            <Card
              style={{
                width: "100%",
                minHeight: "300px",
                backgroundColor: "#e7609b6c",
                textAlign: "center",
                borderRadius: "12px",
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              <Card.Body className="text-black fw-bold px-3 mt-3">
                <Card.Title style={{ fontWeight: "bold", fontSize: "30px", fontFamily: "Lucida Console, monospace" }}>Interests</Card.Title> <br />
                <Card.Text style={{ textAlign: "left", fontSize: "17px", fontFamily: "Helvetica, sans-serif" }}>
                  <ul>
                    <li>Web & app development (HTML, CSS, JS, Python)</li>
                    <li>Minimalist design & productivity</li>
                    <li>Digital graphics (Canva, Photoshop)</li>
                    <li>Website & front-end design</li>
                  </ul>
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col xs={12} md={6} lg={3} className="d-flex justify-content-center">
            <Card
              style={{
                width: "100%",
                minHeight: "300px",
                backgroundColor: "#e7609b6c",
                textAlign: "center",
                borderRadius: "12px",
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              <Card.Body className="text-black fw-bold px-3 mt-3">
                <Card.Title style={{ fontWeight: "bold", fontSize: "30px", fontFamily: "Lucida Console, monospace" }}>Skills</Card.Title> <br />
                <Card.Text style={{ textAlign: "left", fontSize: "17px", fontFamily: "Helvetica, sans-serif" }}>
                  <ul>
                    <li>Web Development (HTML)</li>
                    <li>Organization</li>
                    <li>Video Editing</li>
                    <li>Positive Mindset & Adaptability</li>
                    <li>Time Management</li>
                  </ul>
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      <br />
      <br />
    </div>
  );
}

export default Home;