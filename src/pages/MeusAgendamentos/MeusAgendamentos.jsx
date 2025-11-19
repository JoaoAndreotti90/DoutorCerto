import { useState, useEffect } from "react";
import { Card, Table, Alert, Spinner, Badge, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../supabaseClient";
import { useAuth } from "../../context/AuthContext";
import "./MeusAgendamentos.css";

function MeusAgendamentos() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [agendamentos, setAgendamentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAgendamentos = async () => {
      if (!user) return;

      try {
        setLoading(true);

        const { data, error: fetchError } = await supabase
          .from("agendamentos")
          .select(
            `
            *,
            medicos ( id, nome_completo, especialidade )
          `
          )
          .eq("paciente_id", user.id)
          .order("data_hora", { ascending: true });

        if (fetchError) throw fetchError;

        setAgendamentos(data || []);
      } catch (err) {
        console.error("Erro ao buscar agendamentos:", err);
        setError("Não foi possível carregar seus agendamentos.");
      } finally {
        setLoading(false);
      }
    };

    fetchAgendamentos();
  }, [user]);

  const formatarData = (dataString) => {
    try {
      const data = new Date(dataString);
      return data
        .toLocaleString("pt-BR", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "UTC",
        })
        .replace(",", " às");
    } catch (e) {
      return dataString;
    }
  };

  return (
    <main className="container mt-5">
      <h2 className="mb-4">Meus Agendamentos</h2>
      <p className="text-muted mb-4">
        Acompanhe o histórico e status das suas consultas.
      </p>

      {loading && (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && agendamentos.length === 0 && (
        <Alert variant="info" className="text-center py-5">
          <h4>Você ainda não tem consultas marcadas.</h4>
          <p>Que tal procurar um médico agora?</p>
          <Button variant="primary" href="/">
            Buscar Médico
          </Button>
        </Alert>
      )}

      {!loading && !error && agendamentos.length > 0 && (
        <Card className="shadow-sm border-0">
          <Card.Body className="p-0">
            <Table responsive hover className="m-0 align-middle">
              <thead className="bg-light">
                <tr>
                  <th className="py-3 ps-4">Data e Hora</th>
                  <th className="py-3">Médico</th>
                  <th className="py-3">Especialidade</th>
                  <th className="py-3">Status</th>
                  <th className="py-3 text-end pe-4">Ações</th>
                </tr>
              </thead>
              <tbody>
                {agendamentos.map((item) => (
                  <tr key={item.id}>
                    <td className="ps-4">
                      <strong>{formatarData(item.data_hora)}</strong>
                    </td>
                    <td>
                      {item.medicos?.nome_completo || "Médico não informado"}
                    </td>
                    <td>{item.medicos?.especialidade || "-"}</td>
                    <td>
                      <Badge
                        bg={
                          item.status === "confirmado"
                            ? "success"
                            : item.status === "cancelado"
                            ? "danger"
                            : "warning"
                        }
                      >
                        {item.status ? item.status.toUpperCase() : "PENDENTE"}
                      </Badge>
                    </td>
                    <td className="text-end pe-4">
                      <Button
                        variant="outline-primary"
                        size="sm"
                        onClick={() =>
                          navigate(`/perfil-medico/${item.medico_id}`)
                        }
                        aria-label={`Ver perfil do médico ${item.medicos?.nome_completo}`}
                      >
                        Ver Perfil
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}
    </main>
  );
}

export default MeusAgendamentos;