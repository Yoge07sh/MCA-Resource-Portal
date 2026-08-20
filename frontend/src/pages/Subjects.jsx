import { useEffect, useState } from 'react';
import { Container, Card, Row, Col, Spinner, Alert } from 'react-bootstrap';
import axios from 'axios';

function Subjects() {
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchSubjects = async () => {
            try {
                const response = await axios.get(
                    'http://localhost:3000/api/subjects'
                );

                setSubjects(response.data.subjects);

            } catch (err) {
                console.error(err);
                setError('Failed to fetch subjects');
            } finally {
                setLoading(false);
            }
        };

        fetchSubjects();
    }, []);

    if (loading) {
        return (
            <Container className="text-center mt-5">
                <Spinner animation="border" />
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="mt-5">
                <Alert variant="danger">
                    {error}
                </Alert>
            </Container>
        );
    }

    return (
        <Container className="py-5">

            <h1 className="mb-4">
                MCA Subjects
            </h1>

            <Row className="g-4">

                {subjects.map((subject) => (
                    <Col md={6} lg={4} key={subject._id}>

                        <Card className="h-100 shadow-sm">
                            <Card.Body>

                                <Card.Title>
                                    {subject.name}
                                </Card.Title>

                                <Card.Subtitle className="mb-2 text-muted">
                                    {subject.code}
                                </Card.Subtitle>

                                <Card.Text>
                                    <strong>Semester:</strong>{' '}
                                    {subject.semester}
                                </Card.Text>

                                <Card.Text>
                                    {subject.description}
                                </Card.Text>

                            </Card.Body>
                        </Card>

                    </Col>
                ))}

            </Row>

        </Container>
    );
}

export default Subjects;