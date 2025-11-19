import { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Card,
  Spinner,
  Alert,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../supabaseClient";
import { useAuth } from "../../context/AuthContext";
import CardMedico from "../../components/CardMedico/CardMedico";
import "./Home.css";

function Home() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [busca, setBusca] = useState("");
  const [cidade, setCidade] = useState("");
  const [resultados, setResultados] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (authLoading) return;

    if (user && user.user_metadata?.role === "medico") {
      navigate("/medico");
    }
  }, [user, authLoading, navigate]);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!busca.trim()) return;

    setSearching(true);
    setSearched(true);
    setResultados([]);

    try {
      let query = supabase
        .from("medicos")
        .select("*, avaliacoes(nota)")
        .ilike("especialidade", `%${busca}%`);

      if (cidade.trim()) {
        query = query.ilike("cidade", `%${cidade}%`);
      }

      const { data, error } = await query;

      if (error) throw error;

      const medicosCalculados = data.map((medico) => {
        const notas = medico.avaliacoes || [];
        const totalAvaliacoes = notas.length;

        const somaNotas = notas.reduce((acc, curr) => acc + curr.nota, 0);

        const media = totalAvaliacoes > 0 ? somaNotas / totalAvaliacoes : 0;

        return {
          ...medico,
          totalAvaliacoes,
          mediaNota: media,
        };
      });

      medicosCalculados.sort((a, b) => b.totalAvaliacoes - a.totalAvaliacoes);

      setResultados(medicosCalculados);
    } catch (error) {
      console.error("Erro na busca:", error);
      alert("Erro ao buscar médicos.");
    } finally {
      setSearching(false);
    }
  };

  if (authLoading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  return (
    <main className="py-5 home-container">
      <Container>
        <section className="mb-5">
          <Row className="justify-content-center">
            <Col md={10} lg={8} className="text-center">
              <h1 className="display-4 mb-3">
                Encontre o especialista certo
              </h1>
              <p className="lead text-muted mb-5">
                Digite a especialidade e encontre médicos qualificados perto de
                você.
              </p>

              <Card className="shadow-sm border-0 p-4 mb-5">
                <Form onSubmit={handleSearch}>
                  <Row className="g-3">
                    <Col md={6}>
                      <Form.Control
                        size="lg"
                        type="text"
                        placeholder="Especialidade (Ex: Cardiologista)"
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        aria-label="Buscar por especialidade"
                      />
                    </Col>
                    <Col md={4}>
                      <Form.Control
                        size="lg"
                        type="text"
                        placeholder="Cidade (Ex: São Paulo)"
                        value={cidade}
                        onChange={(e) => setCidade(e.target.value)}
                        aria-label="Filtrar por cidade"
                      />
                    </Col>
                    <Col md={2} className="d-grid">
                      <Button
                        variant="primary"
                        size="lg"
                        type="submit"
                        disabled={searching}
                      >
                        {searching ? "..." : "Buscar"}
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </Card>
            </Col>
          </Row>
        </section>

        <section>
          <Row className="justify-content-center">
            <Col md={10} lg={9}>
              {!searching && searched && resultados.length === 0 && (
                <Alert variant="warning" className="text-center">
                  Nenhum médico encontrado. Tente outros termos.
                </Alert>
              )}

              {!searching && resultados.length > 0 && (
                <>
                  <h5 className="mb-4 text-muted">
                    Médicos Encontrados ({resultados.length})
                  </h5>
                  {resultados.map((medico) => (
                    <CardMedico key={medico.id} medico={medico} />
                  ))}
                </>
              )}
            </Col>
          </Row>
        </section>
      </Container>
    </main>
  );
}

export default Home;