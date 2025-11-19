import { Container } from 'react-bootstrap';
import './Footer.css';

function Footer() {
  return (
    <footer className="py-3 mt-auto">
      <Container>
        <p className="text-center text-muted mb-0">
          &copy; {new Date().getFullYear()} Todos os direitos reservados.
        </p>
      </Container>
    </footer>
  );
}

export default Footer;