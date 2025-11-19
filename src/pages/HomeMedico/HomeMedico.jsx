import { Row, Col, Card, Button } from 'react-bootstrap'; 
import { Link } from 'react-router-dom';
import './HomeMedico.css';

function HomeMedico() {
  return (
    <main className="container mt-5">
      
      <section className="mb-5">
        <h1 className="mb-4">Painel do Médico</h1>
        <p>Bem-vindo, Doutor! O que deseja fazer hoje?</p>
      </section>
      
      <section>
        <Row className="mt-4 g-4">
          
          <Col md={6}>
            <Card className="h-100 shadow-sm text-center p-4">
              <Card.Body>
                <Card.Title>Minha Agenda</Card.Title>
                <Card.Text>
                  Veja seus horários e consultas marcadas.
                </Card.Text>
                <Button 
                  as={Link} 
                  to="/minha-agenda" 
                  variant="primary"
                  aria-label="Ver minha agenda de consultas"
                >
                  Ver Agenda
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="h-100 shadow-sm text-center p-4">
              <Card.Body>
                <Card.Title>Editar Perfil</Card.Title>
                <Card.Text>
                  Atualize suas especialidades e dados de contato.
                </Card.Text>
                <Button 
                  as={Link} 
                  to="/perfil" 
                  variant="outline-primary"
                  aria-label="Editar meu perfil profissional"
                >
                  Editar Perfil
                </Button>
              </Card.Body>
            </Card>
          </Col>
          
        </Row>
      </section>
    </main>
  );
}

export default HomeMedico;