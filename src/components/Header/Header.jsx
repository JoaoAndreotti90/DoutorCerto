import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';
import { useAuth } from '../../context/AuthContext';

function Header() {

  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const role = user?.user_metadata?.role; 
  const isMedico = role === 'medico';

  const nomeExibicao = user?.user_metadata?.full_name || user?.email;

  const destinationLink = isMedico ? '/medico' : '/';

  const handleLogout = async () => {
    try {
      await signOut();      
      navigate('/login');  
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
  };

  return (

    <header>
      <Navbar expand="lg" className="shadow-sm">
        <Container>
          
          <Navbar.Brand as={Link} to={destinationLink} className="logo-doutorcerto">
            DoutorCerto
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />

          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto"> 

              {!user ? ( 
                <>
                  <Nav.Link as={Link} to="/para-medicos">Para Médicos</Nav.Link>
                  <Nav.Link as={Link} to="/login">Entrar</Nav.Link>
                  <Nav.Link as={Link} to="/cadastro">Cadastrar</Nav.Link>
                </>
              ) : ( 
                <>
                  {!isMedico && (
                    <Nav.Link as={Link} to="/meus-agendamentos">Meus Agendamentos</Nav.Link>
                  )}

                  {isMedico && (
                    <Nav.Link as={Link} to="/minha-agenda">Minha Agenda</Nav.Link>
                  )}

                  <NavDropdown 
                    title={`Olá, ${nomeExibicao}`} 
                    id="basic-nav-dropdown"
                    align="end" 
                  >
                    {isMedico && (
                        <NavDropdown.Item as={Link} to="/medico">Painel Principal</NavDropdown.Item>
                    )}
                    
                    <NavDropdown.Item as={Link} to="/perfil">Meu Perfil</NavDropdown.Item>
                    <NavDropdown.Divider />
                    
                    <NavDropdown.Item onClick={handleLogout} className="text-danger">
                      Sair
                    </NavDropdown.Item>

                  </NavDropdown>
                </>
              )}

            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}

export default Header;