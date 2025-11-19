import { useState } from "react";
import {
  Form,
  Button,
  Container,
  Row,
  Col,
  Card,
  Alert,
  Spinner,
} from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../supabaseClient";
import "./Cadastro.css";

const initialFormData = {
  nome_completo: "",
  email: "",
  password: "",
  confirmPassword: "",
  cidade: "",
  crm: "",
  especialidade: "",
};

function Cadastro() {
  const [userType, setUserType] = useState("paciente");
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmitCadastro = async (event) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError("As senhas não conferem!");
      setLoading(false);
      return;
    }

    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            role: userType,
            full_name: formData.nome_completo,
          },
        },
      });

      if (authError) throw authError;

      const userId = data.user.id;
      let tableName = userType === "paciente" ? "pacientes" : "medicos";

      let profileData = {
        id: userId,
        nome_completo: formData.nome_completo,
        cidade: formData.cidade,
      };

      if (userType === "medico") {
        profileData.crm = formData.crm;
        profileData.especialidade = formData.especialidade;
      }

      const { error: insertError } = await supabase
        .from(tableName)
        .insert(profileData);

      if (insertError) throw insertError;

      setLoading(false);
      navigate("/login", { state: { message: "Conta criada com sucesso!" } });
    } catch (error) {
      setLoading(false);
      if (error.message.includes("already registered")) {
        setError("Este e-mail já está em uso.");
      } else {
        setError(error.message);
      }
    }
  };

  return (
    <Container className="mt-5">
      <Row>
        <Col md={8} lg={6} className="mx-auto">
          <Card className="shadow-sm p-4">
            <h2 className="text-center mb-4">Criar Conta</h2>

            {error && <Alert variant="danger">{error}</Alert>}

            <div className="mb-4 text-center">
              <Form.Check
                inline
                type="radio"
                label="Sou Paciente"
                name="userType"
                id="radio-paciente"
                checked={userType === "paciente"}
                onChange={() => setUserType("paciente")}
              />
              <Form.Check
                inline
                type="radio"
                label="Sou Médico"
                name="userType"
                id="radio-medico"
                checked={userType === "medico"}
                onChange={() => setUserType("medico")}
              />
            </div>

            <Form onSubmit={handleSubmitCadastro}>
              <Form.Group className="mb-3" controlId="nome_completo">
                <Form.Label>Nome Completo</Form.Label>
                <Form.Control
                  required
                  type="text"
                  onChange={handleChange}
                  placeholder="Seu nome completo"
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  required
                  type="email"
                  onChange={handleChange}
                  placeholder="seu@email.com"
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="cidade">
                <Form.Label>Cidade</Form.Label>
                <Form.Control
                  required
                  type="text"
                  onChange={handleChange}
                  placeholder="Ex: São Paulo"
                />
              </Form.Group>

              {userType === "medico" && (
                <div className="p-3 mb-3 bg-light rounded border">
                  <h6 className="text-primary mb-3">Dados Profissionais</h6>
                  <Form.Group className="mb-3" controlId="crm">
                    <Form.Label>CRM</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      onChange={handleChange}
                      placeholder="00000-UF"
                    />
                  </Form.Group>
                  <Form.Group className="mb-2" controlId="especialidade">
                    <Form.Label>Especialidade</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      onChange={handleChange}
                      placeholder="Ex: Cardiologia"
                    />
                  </Form.Group>
                </div>
              )}

              <Form.Group className="mb-3" controlId="password">
                <Form.Label>Senha</Form.Label>
                <Form.Control
                  required
                  type="password"
                  onChange={handleChange}
                  placeholder="Mínimo 6 caracteres"
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="confirmPassword">
                <Form.Label>Confirmar Senha</Form.Label>
                <Form.Control
                  required
                  type="password"
                  onChange={handleChange}
                  placeholder="Repita a senha"
                />
              </Form.Group>

              <Button className="w-100 btn-lg" type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <Spinner
                      as="span"
                      animation="border"
                      size="sm"
                      role="status"
                      aria-hidden="true"
                    />{" "}
                    Criando...
                  </>
                ) : (
                  "Criar Conta"
                )}
              </Button>
            </Form>

            <div className="text-center mt-3">
              <small>
                Já tem uma conta? <Link to="/login">Faça Login</Link>
              </small>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Cadastro;