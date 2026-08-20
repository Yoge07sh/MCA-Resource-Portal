import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <Container className="py-5">

            <div className="text-center mb-5">
                <h1>MCA Resource Portal</h1>

                <p className="lead">
                    Find subjects, notes, assignments and other
                    resources for your MCA studies.
                </p>

                <Button as={Link} to="/subjects" variant="primary">
                    Explore Subjects
                </Button>
            </div>

            <Row className="g-4">

                <Col md={6}>
                    <Card className="h-100 shadow-sm">
                        <Card.Body>
                            <Card.Title>📚 Subjects</Card.Title>

                            <Card.Text>
                                Browse your MCA subjects and find
                                resources related to each subject.
                            </Card.Text>

                            <Button
                                as={Link}
                                to="/subjects"
                                variant="outline-primary"
                            >
                                View Subjects
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={6}>
                    <Card className="h-100 shadow-sm">
                        <Card.Body>
                            <Card.Title>📄 Resources</Card.Title>

                            <Card.Text>
                                Access notes, assignments, previous
                                year papers and other study materials.
                            </Card.Text>

                            <Button
                                as={Link}
                                to="/resources"
                                variant="outline-primary"
                            >
                                View Resources
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>

            </Row>

        </Container>
    );
}

export default Home;