import { Card, Button, Row, Col, Image, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import StarRating from "../StarRating/StarRating";
import "./CardMedico.css";

function CardMedico({ medico }) {
  const navigate = useNavigate();

  const verPerfil = () => {
    navigate(`/perfil-medico/${medico.id}`);
  };

  return (
    <Card as="article" className="mb-4 shadow-sm border-0 overflow-hidden">
      <Row className="g-0 align-items-center">
        <Col
          md={3}
          lg={2}
          className="text-center p-3 d-flex justify-content-center align-items-center"
        >
          {medico.avatar_url ? (
            <Image
              src={medico.avatar_url}
              alt={`Foto do Dr(a) ${medico.nome_completo}`}
              roundedCircle
              className="medico-avatar"
            />
          ) : (
            <div className="bg-white rounded-circle d-flex align-items-center justify-content-center shadow-sm medico-avatar-placeholder">
              <span className="h3 text-primary m-0">
                {medico.nome_completo?.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
        </Col>

        <Col md={6} lg={7}>
          <Card.Body>
            <div className="d-flex align-items-center mb-1 flex-wrap">
              <h4
                className="mb-0 me-2 text-dark medico-name"
                onClick={verPerfil}
              >
                {medico.nome_completo}
              </h4>
              <Badge bg="info" text="dark" className="fw-normal">
                {medico.especialidade}
              </Badge>
            </div>

            <div className="mb-2 d-flex align-items-center">
              <StarRating nota={medico.mediaNota || 0} tamanho="18px" />
              <span className="ms-2 text-muted small medico-rating-count">
                ({medico.totalAvaliacoes || 0} avaliações)
              </span>
            </div>

            <div className="text-muted mb-2 medico-info-text">
              <span className="me-3">CRM: {medico.crm}</span>
              {medico.cidade && <span>Cidade: {medico.cidade}</span>}
            </div>

            {medico.descricao ? (
              <p className="text-secondary small mb-0">
                {medico.descricao.length > 100
                  ? medico.descricao.substring(0, 100) + "..."
                  : medico.descricao}
              </p>
            ) : (
              <p className="text-muted small fst-italic mb-0">
                Sem descrição disponível.
              </p>
            )}
          </Card.Body>
        </Col>

        <Col md={3} className="p-3 text-center text-md-end border-start-md">
          <Button
            variant="outline-primary"
            className="w-100 mb-2"
            onClick={verPerfil}
          >
            Ver Perfil
          </Button>
          <Button variant="primary" className="w-100" onClick={verPerfil}>
            Agendar Agora
          </Button>
        </Col>
      </Row>
    </Card>
  );
}

export default CardMedico;