import { useState, useEffect } from "react";
import { Card, Table, Alert, Spinner, Badge, Button } from "react-bootstrap";
import { supabase } from "../../supabaseClient";
import { useAuth } from "../../context/AuthContext";
import "./MinhaAgenda.css";

function MinhaAgenda() {
  const { user } = useAuth();
  const [agendamentos, setAgendamentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState(null);

  useEffect(() => {
    const fetchAgendamentos = async () => {
      if (!user) return;

      try {
        const { data, error: supabaseError } = await supabase
          .from("agendamentos")
          .select(
            `
            *,
            pacientes ( nome_completo )
          `
          )
          .eq("medico_id", user.id)
          .order("data_hora", { ascending: true });

        if (supabaseError) throw supabaseError;

        setAgendamentos(data || []);
      } catch (err) {
        console.error("Erro ao buscar agenda:", err);
        setError("Não foi possível carregar sua agenda.");
      } finally {
        setLoading(false);
      }
    };

    fetchAgendamentos();
  }, [user]);

  const atualizarStatus = async (idAgendamento, novoStatus) => {
    try {
      setUpdating(idAgendamento);

      const { error: updateError } = await supabase
        .from("agendamentos")
        .update({ status: novoStatus })
        .eq("id", idAgendamento);

      if (updateError) throw updateError;

      setAgendamentos((prev) =>
        prev.map((item) =>
          item.id === idAgendamento ? { ...item, status: novoStatus } : item
        )
      );
    } catch (err) {
      alert("Erro ao atualizar o status. Tente novamente.");
    } finally {
      setUpdating(null);
    }
  };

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
      <h2 className="mb-4">Minha Agenda de Consultas</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      {loading && (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
        </div>
      )}

      {!loading && !error && agendamentos.length === 0 && (
        <Alert variant="info" className="text-center py-5">
          <h4>Você ainda não tem consultas agendadas.</h4>
        </Alert>
      )}

      {!loading && !error && agendamentos.length > 0 && (
        <Card className="shadow-sm border-0">
          <Card.Body className="p-0">
            <Table responsive hover className="m-0 align-middle">
              <thead className="bg-light">
                <tr>
                  <th className="py-3 ps-4">Data e Hora</th>
                  <th className="py-3">Paciente</th>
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
                    <td>{item.pacientes?.nome_completo || "Paciente"}</td>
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
                      {item.status === "pendente" ? (
                        <>
                          <Button
                            variant="outline-success"
                            size="sm"
                            className="me-2"
                            disabled={updating === item.id}
                            onClick={() =>
                              atualizarStatus(item.id, "confirmado")
                            }
                            aria-label="Aceitar consulta"
                          >
                            Aceitar
                          </Button>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            disabled={updating === item.id}
                            onClick={() =>
                              atualizarStatus(item.id, "cancelado")
                            }
                            aria-label="Recusar consulta"
                          >
                            Recusar
                          </Button>
                        </>
                      ) : (
                        <span className="text-muted small">Resolvido</span>
                      )}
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

export default MinhaAgenda;