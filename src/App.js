import { Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import GuestRoute from './components/GuestRoute/GuestRoute';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import Home from './pages/Home/Home';
import ParaMedicos from './pages/ParaMedicos/ParaMedicos';
import PerfilMedico from './pages/PerfilMedico/PerfilMedico';
import Login from './pages/Login/Login';
import Cadastro from './pages/Cadastro/Cadastro';
import Perfil from './pages/Perfil/Perfil';
import MeusAgendamentos from './pages/MeusAgendamentos/MeusAgendamentos';
import MinhaAgenda from './pages/MinhaAgenda/MinhaAgenda';
import HomeMedico from './pages/HomeMedico/HomeMedico';
import './App.css';

function App() {
  return (
    <div className="d-flex flex-column app-container">
      
      <Header />

      <main className="container my-4 flex-grow-1">
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/para-medicos" element={<ParaMedicos />} />
          <Route path="/perfil-medico/:id" element={<PerfilMedico />} />
          <Route 
            path="/login" 
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            } 
          />
          <Route 
            path="/cadastro" 
            element={
              <GuestRoute>
                <Cadastro />
              </GuestRoute>
            } 
          />

          <Route 
            path="/perfil" 
            element={
              <ProtectedRoute>
                <Perfil />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/meus-agendamentos" 
            element={
              <ProtectedRoute>
                <MeusAgendamentos />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/minha-agenda" 
            element={
              <ProtectedRoute>
                <MinhaAgenda />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/medico" 
            element={
              <ProtectedRoute>
                <HomeMedico />
              </ProtectedRoute>
            } 
          />

        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;