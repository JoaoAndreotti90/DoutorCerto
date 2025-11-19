import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./ParaMedicos.css";

function ParaMedicos() {
  return (
    <main>
      <section className="bg-light py-5 mb-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="mb-4 mb-md-0">
              <h1 className="display-4 fw-bold text-primary">
                Expanda seu consultório com o DoutorCerto
              </h1>
              <p className="lead text-muted my-4">
                Conectamos você a milhares de pacientes, organizamos sua agenda
                e construímos sua reputação online. Tudo em um só lugar.
              </p>
              <div className="d-grid gap-2 d-md-flex justify-content-md-start">
                <Button
                  as={Link}
                  to="/cadastro"
                  variant="primary"
                  size="lg"
                  className="px-5"
                >
                  Cadastre-se Grátis
                </Button>
                <Button
                  as={Link}
                  to="/login"
                  variant="outline-secondary"
                  size="lg"
                  className="px-4"
                >
                  Já tenho conta
                </Button>
              </div>
            </Col>
            <Col md={6}>
              <img
                src="https://www.simplanodesaude.com.br/wp-content/uploads/2023/10/most-important-person-healthcare-team-is-patient-portrait-group-medical-practitioners-standing-together-hospital.jpg"
                alt="Equipe médica reunida"
                className="img-fluid rounded-3 shadow-lg"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://via.placeholder.com/600x400?text=Doutor+Certo";
                }}
              />
            </Col>
          </Row>
        </Container>
      </section>

      <section className="container mb-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Por que ser um especialista DoutorCerto?</h2>
          <p className="text-muted">
            Ferramentas pensadas para o seu dia a dia.
          </p>
        </div>

        <Row>
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0 text-center p-4">
              <div className="mb-3">
                <i className="fi fi-br-search feature-icon"></i>
              </div>
              <Card.Title>Mais Visibilidade</Card.Title>
              <Card.Text className="text-muted">
                Apareça nas buscas de pacientes da sua cidade e especialidade.
                Seu perfil completo com foto e biografia atrai mais confiança.
              </Card.Text>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0 text-center p-4">
              <div className="mb-3">
                <i className="fi fi-ss-calendar feature-icon"></i>
              </div>
              <Card.Title>Agenda Inteligente</Card.Title>
              <Card.Text className="text-muted">
                Receba solicitações de consulta em tempo real. Aceite ou recuse
                agendamentos com apenas um clique através do seu painel.
              </Card.Text>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0 text-center p-4">
              <div className="mb-3">
                <i className="fi fi-sr-star feature-icon"></i>
              </div>
              <Card.Title>Construa Reputação</Card.Title>
              <Card.Text className="text-muted">
                Receba avaliações e feedbacks dos seus pacientes. Uma boa nota
                média coloca você no topo das pesquisas.
              </Card.Text>
            </Card>
          </Col>
        </Row>
      </section>

      <section className="bg-primary text-white py-5">
        <Container className="text-center">
          <h2 className="mb-4">Como começar?</h2>
          <Row className="justify-content-center">
            <Col md={3} className="mb-3">
              <div className="bg-white text-primary rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 step-circle">
                1
              </div>
              <h5>Crie sua conta</h5>
              <p className="small text-white-50">
                Cadastro rápido selecionando a opção "Sou Médico".
              </p>
            </Col>
            <Col md={3} className="mb-3">
              <div className="bg-white text-primary rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 step-circle">
                2
              </div>
              <h5>Complete seu Perfil</h5>
              <p className="small text-white-50">
                Adicione foto, CRM, especialidade e uma descrição.
              </p>
            </Col>
            <Col md={3} className="mb-3">
              <div className="bg-white text-primary rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 step-circle">
                3
              </div>
              <h5>Atenda Pacientes</h5>
              <p className="small text-white-50">
                Gerencie sua agenda e receba avaliações.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="container py-5 text-center">
        <h2 className="mb-3">Pronto para modernizar seu atendimento?</h2>
        <p className="lead mb-4">Junte-se a centenas de especialistas.</p>
        <Button
          as={Link}
          to="/cadastro"
          variant="success"
          size="lg"
          className="px-5 rounded-pill"
        >
          Quero criar minha conta agora
        </Button>
      </section>
    </main>
  );
}

export default ParaMedicos;