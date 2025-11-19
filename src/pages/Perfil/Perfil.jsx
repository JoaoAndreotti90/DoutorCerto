import { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
  Spinner,
  Image,
} from "react-bootstrap";
import { supabase } from "../../supabaseClient";
import { useAuth } from "../../context/AuthContext";
import "./Perfil.css";

function Perfil() {
  const { user, profile } = useAuth();

  const [formData, setFormData] = useState({
    nome_completo: "",
    cidade: "",
    crm: "",
    especialidade: "",
    descricao: "",
    avatar_url: "",
  });

  const [loadingData, setLoadingData] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const fetchPerfil = async () => {
      if (!user || !profile) return;
      try {
        setLoadingData(true);

        const tabela = profile.type === "medico" ? "medicos" : "pacientes";

        const { data, error } = await supabase
          .from(tabela)
          .select("*")
          .eq("id", user.id)
          .maybeSingle();

        if (error) throw error;

        if (data) {
          setFormData({
            nome_completo: data.nome_completo || "",
            cidade: data.cidade || "",
            crm: data.crm || "",
            especialidade: data.especialidade || "",
            descricao: data.descricao || "",
            avatar_url: data.avatar_url || "",
          });
        } else {
          setFormData((prev) => ({
            ...prev,
            nome_completo: profile.nome_completo,
          }));
        }
      } catch (error) {
        console.error("Erro ao buscar perfil:", error);
      } finally {
        setLoadingData(false);
      }
    };
    fetchPerfil();
  }, [user, profile]);

  const handleUpload = async (event) => {
    try {
      setUploading(true);
      setMessage(null);

      if (!event.target.files || event.target.files.length === 0) {
        throw new Error("Selecione uma imagem.");
      }

      const file = event.target.files[0];
      const fileExt = file.name.split(".").pop();
      const fileName = `${user.id}-${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file);
      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from("avatars")
        .getPublicUrl(filePath);

      setFormData((prev) => ({ ...prev, avatar_url: data.publicUrl }));
      setMessage({
        type: "info",
        text: "Foto carregada! Salve para confirmar.",
      });
    } catch (error) {
      setMessage({ type: "danger", text: "Erro no upload: " + error.message });
    } finally {
      setUploading(false);
    }
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.id]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const tabela = profile.type === "medico" ? "medicos" : "pacientes";

      const updates = {
        id: user.id,
        nome_completo: formData.nome_completo,
        cidade: formData.cidade,
        avatar_url: formData.avatar_url,
        updated_at: new Date(),
      };

      if (profile.type === "medico") {
        updates.crm = formData.crm;
        updates.especialidade = formData.especialidade;
        updates.descricao = formData.descricao;
      }

      const { error } = await supabase.from(tabela).upsert(updates);
      if (error) throw error;

      setMessage({ type: "success", text: "Perfil atualizado com sucesso!" });
    } catch (error) {
      setMessage({ type: "danger", text: error.message });
    } finally {
      setSaving(false);
    }
  };

  if (loadingData) {
    return (
      <Container className="mt-5 text-center">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  return (
    <main className="container mt-5">
      <Row>
        <Col md={8} lg={6} className="mx-auto">
          <section>
            <Card className="shadow-sm p-4">
              <h3 className="mb-4">Meu Perfil</h3>

              {message && (
                <Alert variant={message.type}>{message.text}</Alert>
              )}

              <Form onSubmit={handleSave}>
                <div className="text-center mb-4">
                  <div className="mb-3 d-flex justify-content-center">
                    {formData.avatar_url ? (
                      <Image
                        src={formData.avatar_url}
                        roundedCircle
                        className="profile-avatar"
                        alt="Foto de perfil"
                      />
                    ) : (
                      <div className="bg-light rounded-circle d-flex align-items-center justify-content-center profile-placeholder">
                        <span className="text-muted">Sem foto</span>
                      </div>
                    )}
                  </div>
                  <Form.Group controlId="avatarUpload" className="mb-3">
                    <Form.Label
                      className="btn btn-outline-primary btn-sm upload-label"
                    >
                      {uploading ? "Enviando..." : "Alterar Foto"}
                      <Form.Control
                        type="file"
                        accept="image/*"
                        onChange={handleUpload}
                        className="d-none"
                        disabled={uploading}
                        aria-label="Upload de foto de perfil"
                      />
                    </Form.Label>
                  </Form.Group>
                </div>

                <Form.Group className="mb-3">
                  <Form.Label>Nome Completo</Form.Label>
                  <Form.Control
                    id="nome_completo"
                    value={formData.nome_completo}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Cidade</Form.Label>
                  <Form.Control
                    id="cidade"
                    value={formData.cidade}
                    onChange={handleChange}
                  />
                </Form.Group>

                {profile?.type === "medico" && (
                  <>
                    <Form.Group className="mb-3">
                      <Form.Label>CRM</Form.Label>
                      <Form.Control
                        id="crm"
                        value={formData.crm}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Especialidade</Form.Label>
                      <Form.Control
                        id="especialidade"
                        value={formData.especialidade}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Sobre Mim (Descrição)</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        id="descricao"
                        value={formData.descricao}
                        onChange={handleChange}
                        placeholder="Fale um pouco sobre sua experiência..."
                      />
                    </Form.Group>
                  </>
                )}

                <Button
                  className="w-100 mt-3"
                  type="submit"
                  disabled={saving}
                >
                  {saving ? "Salvando..." : "Salvar Alterações"}
                </Button>
              </Form>
            </Card>
          </section>
        </Col>
      </Row>
    </main>
  );
}

export default Perfil;