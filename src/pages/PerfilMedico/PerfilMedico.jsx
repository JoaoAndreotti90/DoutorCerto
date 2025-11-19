import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Card,
  Button,
  Form,
  Alert,
  Spinner,
  Row,
  Col,
  Badge,
  Image,
  ListGroup,
} from "react-bootstrap";
import { supabase } from "../../supabaseClient";
import { useAuth } from "../../context/AuthContext";
import StarRating from "../../components/StarRating/StarRating";
import "./PerfilMedico.css";

function PerfilMedico() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [medico, setMedico] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dataConsulta, setDataConsulta] = useState("");
  const [agendando, setAgendando] = useState(false);
  const [mensagem, setMensagem] = useState(null);
  const [avaliacoes, setAvaliacoes] = useState([]);
  const [mediaNota, setMediaNota] = useState(0);
  const [novaNota, setNovaNota] = useState(0);
  const [novoComentario, setNovoComentario] = useState("");
  const [enviandoAvaliacao, setEnviandoAvaliacao] = useState(false);
  const [reviewMessage, setReviewMessage] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const { data: medicoData, error: medicoError } = await supabase
          .from("medicos")
          .select("*")
          .eq("id", id)
          .single();

        if (medicoError) throw medicoError;
        setMedico(medicoData);

        const { data: reviewsData, error: reviewsError } = await supabase
          .from("avaliacoes")
          .select("*, pacientes(nome_completo)")
          .eq("medico_id", id)
          .order("created_at", { ascending: false });

        if (reviewsError) throw reviewsError;

        setAvaliacoes(reviewsData || []);

        if (reviewsData && reviewsData.length > 0) {
          const total = reviewsData.reduce((acc, curr) => acc + curr.nota, 0);
          setMediaNota(total / reviewsData.length);
        } else {
          setMediaNota(0);
        }
      } catch (error) {
        console.error("Erro:", error);
        setMensagem({ type: "danger", text: "Erro ao carregar dados." });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleAgendar = async (e) => {
    e.preventDefault();
    if (!user) return alert("Faça login para agendar!");

    setAgendando(true);
    setMensagem(null);

    try {
      const { error } = await supabase.from("agendamentos").insert({
        medico_id: id,
        paciente_id: user.id,
        data_hora: dataConsulta,
        status: "pendente",
      });

      if (error) throw error;

      setMensagem({ type: "success", text: "Consulta agendada!" });
      setDataConsulta("");
      setTimeout(() => navigate("/meus-agendamentos"), 2000);
    } catch (error) {
      setMensagem({ type: "danger", text: error.message });
    } finally {
      setAgendando(false);
    }
  };

  const handleEnviarAvaliacao = async (e) => {
    e.preventDefault();
    setReviewMessage(null);

    if (!user) return alert("Faça login para avaliar!");
    if (novaNota === 0) {
      setReviewMessage({
        type: "warning",
        text: "Por favor, selecione as estrelas para dar sua nota.",
      });
      return;
    }

    setEnviandoAvaliacao(true);
    try {
      const { data, error } = await supabase
        .from("avaliacoes")
        .insert({
          medico_id: id,
          paciente_id: user.id,
          nota: novaNota,
          comentario: novoComentario,
        })
        .select("*, pacientes(nome_completo)")
        .single();

      if (error) throw error;

      const novasAvaliacoes = [data, ...avaliacoes];
      setAvaliacoes(novasAvaliacoes);

      const total = novasAvaliacoes.reduce((acc, curr) => acc + curr.nota, 0);
      setMediaNota(total / novasAvaliacoes.length);

      setNovaNota(0);
      setNovoComentario("");
      setReviewMessage({
        type: "success",
        text: "Sua avaliação foi enviada com sucesso! Obrigado.",
      });

      setTimeout(() => setReviewMessage(null), 5000);
    } catch (error) {
      setReviewMessage({
        type: "danger",
        text: "Erro ao avaliar: " + error.message,
      });
    } finally {
      setEnviandoAvaliacao(false);
    }
  };

  if (loading)
    return (
      <Container className="mt-5 text-center">
        <Spinner animation="border" />
      </Container>
    );
  if (!medico)
    return (
      <Container className="mt-5">
        <Alert variant="warning">Médico não encontrado.</Alert>
      </Container>
    );

  return (
    <main className="container mt-5 mb-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="shadow-sm mb-4 border-0">
            <Card.Body className="text-center p-4">
              <div className="mb-3 d-flex justify-content-center">
                {medico.avatar_url ? (
                  <Image
                    src={medico.avatar_url}
                    roundedCircle
                    className="medico-avatar-lg"
                    alt={`Foto do Dr(a) ${medico.nome_completo}`}
                  />
                ) : (
                  <div className="bg-light rounded-circle d-flex align-items-center justify-content-center medico-avatar-placeholder">
                    <span className="h2 text-secondary m-0">
                      {medico.nome_completo.charAt(0)}
                    </span>
                  </div>
                )}
              </div>

              <h2>{medico.nome_completo}</h2>
              <Badge bg="primary" className="mb-2 px-3 py-2">
                {medico.especialidade}
              </Badge>

              <div className="mb-3 d-flex align-items-center justify-content-center">
                <StarRating nota={mediaNota} tamanho="20px" />
                <div className="ms-2 text-start rating-info">
                  <span className="fw-bold text-dark rating-value">
                    {mediaNota > 0 ? mediaNota.toFixed(1) : ""}
                  </span>
                  <small className="text-muted rating-count">
                    ({avaliacoes.length}{" "}
                    {avaliacoes.length === 1 ? "avaliação" : "avaliações"})
                  </small>
                </div>
              </div>

              <div className="text-muted mb-3">
                <p className="mb-1">CRM: {medico.crm}</p>
                {medico.cidade && (
                  <p className="mb-0">
                    <small>Cidade: {medico.cidade}</small>
                  </p>
                )}
              </div>

              {medico.descricao && (
                <div className="mt-4 pt-3 border-top text-start">
                  <h6 className="text-dark">Sobre o especialista:</h6>
                  <p className="text-muted small medico-description">
                    {medico.descricao}
                  </p>
                </div>
              )}
            </Card.Body>
          </Card>

          <section>
            <Card className="shadow-sm border-0 mb-4">
              <Card.Header className="bg-white border-bottom-0 pt-4 px-4">
                <h4>Agendar Consulta</h4>
              </Card.Header>
              <Card.Body className="p-4">
                {mensagem && (
                  <Alert variant={mensagem.type}>{mensagem.text}</Alert>
                )}
                <Form onSubmit={handleAgendar}>
                  <Row>
                    <Col md={8}>
                      <Form.Control
                        type="datetime-local"
                        required
                        value={dataConsulta}
                        onChange={(e) => setDataConsulta(e.target.value)}
                        aria-label="Data e hora da consulta"
                      />
                    </Col>
                    <Col md={4}>
                      <Button
                        variant="success"
                        className="w-100"
                        type="submit"
                        disabled={agendando}
                      >
                        {agendando ? "..." : "Confirmar"}
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </Card.Body>
            </Card>
          </section>

          <section>
            <Card className="shadow-sm border-0">
              <Card.Header className="bg-white pt-4 px-4 border-bottom-0">
                <h4>Avaliações dos Pacientes</h4>
              </Card.Header>
              <Card.Body className="p-4">
                {reviewMessage && (
                  <Alert
                    variant={reviewMessage.type}
                    onClose={() => setReviewMessage(null)}
                    dismissible
                  >
                    {reviewMessage.text}
                  </Alert>
                )}

                {user && user.user_metadata?.role !== "medico" && (
                  <div className="mb-5 p-3 bg-light rounded border">
                    <h6 className="mb-3">Deixe sua avaliação:</h6>
                    <Form onSubmit={handleEnviarAvaliacao}>
                      <div className="mb-2">
                        <span className="me-2">Sua nota:</span>
                        <StarRating
                          nota={novaNota}
                          onChange={setNovaNota}
                          tamanho="24px"
                        />
                      </div>
                      <Form.Group className="mb-3">
                        <Form.Control
                          as="textarea"
                          rows={2}
                          placeholder="Escreva um comentário sobre o atendimento..."
                          value={novoComentario}
                          onChange={(e) => setNovoComentario(e.target.value)}
                        />
                      </Form.Group>
                      <Button
                        variant="outline-primary"
                        size="sm"
                        type="submit"
                        disabled={enviandoAvaliacao}
                      >
                        {enviandoAvaliacao
                          ? "Enviando..."
                          : "Enviar Avaliação"}
                      </Button>
                    </Form>
                  </div>
                )}

                {avaliacoes.length === 0 ? (
                  <p className="text-muted text-center py-3">
                    Este médico ainda não possui avaliações.
                  </p>
                ) : (
                  <ListGroup variant="flush">
                    {avaliacoes.map((review) => (
                      <ListGroup.Item key={review.id} className="px-0 py-3">
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <strong className="text-dark d-block">
                              {review.pacientes?.nome_completo || "Paciente"}
                            </strong>
                            <small className="text-muted">
                              {new Date(review.created_at).toLocaleDateString()}
                            </small>
                          </div>
                          <StarRating nota={review.nota} tamanho="16px" />
                        </div>
                        <p className="mt-2 mb-0 text-secondary">
                          {review.comentario}
                        </p>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                )}
              </Card.Body>
            </Card>
          </section>
        </Col>
      </Row>
    </main>
  );
}

export default PerfilMedico;