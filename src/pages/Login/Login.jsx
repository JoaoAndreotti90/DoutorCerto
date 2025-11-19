import { useState } from "react";
import { Form, Button, Row, Col, Card, Alert, Spinner } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../../supabaseClient";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();
  const successMessage = location.state?.message;

  const handleSubmitLogin = async (event) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const { data, error: loginError } = await supabase.auth.signInWithPassword(
        {
          email: email,
          password: password,
        }
      );

      if (loginError) throw loginError;

      const usuarioTipo = data.user.user_metadata?.role;

      if (usuarioTipo === "medico") {
        navigate("/medico");
      } else {
        navigate("/");
      }
    } catch (error) {
      setLoading(false);

      if (error.message.includes("Invalid login credentials")) {
        setError("Email ou senha inválidos. Tente novamente.");
      } else {
        setError(error.message);
      }
    }
  };

  return (
    <main className="container mt-5">
      <Row>
        <Col md={8} lg={6} xl={5} className="mx-auto">
          <Card className="shadow-sm">
            <Card.Body className="p-4">
              <h2 className="text-center mb-4">Entrar no DoutorCerto</h2>

              {successMessage && (
                <Alert variant="success">{successMessage}</Alert>
              )}
              {error && <Alert variant="danger">{error}</Alert>}

              <Form onSubmit={handleSubmitLogin}>
                <Form.Group className="mb-3" controlId="loginEmail">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="seuemail@exemplo.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="loginPassword">
                  <Form.Label>Senha</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Sua senha"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </Form.Group>

                <Button
                  variant="primary"
                  type="submit"
                  className="w-100"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Spinner
                        as="span"
                        animation="border"
                        size="sm"
                        role="status"
                        aria-hidden="true"
                      />{" "}
                      Entrando...
                    </>
                  ) : (
                    "Entrar"
                  )}
                </Button>
              </Form>

              <div className="text-center mt-3">
                <small>
                  Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link>
                </small>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </main>
  );
}

export default Login;