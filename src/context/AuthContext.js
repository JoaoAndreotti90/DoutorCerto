import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

// 1. CRIAÇÃO DO CONTEXTO
// O Contexto é como uma "caixa global" de dados.
// Tudo que colocarmos aqui ficará acessível por qualquer página do site.
const AuthContext = createContext();

export function AuthProvider({ children }) {
  // ESTADOS (A memória do contexto):
  // user: O objeto bruto de autenticação do Supabase (email, id, tokens).
  // profile: Um objeto simplificado que criamos para facilitar (contém apenas o que precisamos: tipo, nome).
  // loading: A "trava" de segurança. Enquanto for true, o site não mostra nada (evita piscar tela de login).
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // FUNÇÃO: Verifica a sessão inicial (ao dar F5 ou abrir o site)
    const checkUser = async () => {
      try {
        // Pergunta ao navegador se já existe uma sessão salva (cookies/localStorage)
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session?.user) {
          montarPerfilRapido(session.user);
        }
      } catch (error) {
        console.error("Erro na verificação de sessão:", error);
      } finally {
        // IMPORTANTE: Libera o site para carregar, independente se achou usuário ou não.
        setLoading(false); 
      }
    };

    checkUser();

    // LISTENER (Ouvinte): Fica vigiando mudanças em tempo real (Login, Logout, Token expirado)
    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        // Se alguém logou, monta o perfil imediatamente
        montarPerfilRapido(session.user);
      } else {
        // Se fez logout, limpa tudo
        setUser(null);
        setProfile(null);
      }
      // Garante que o loading pare após a mudança de estado
      setLoading(false);
    });

    // CLEANUP: Quando o componente morre, paramos de escutar para não gastar memória
    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // --- ESTRATÉGIA DE PERFORMANCE ---
  // Em vez de fazer uma requisição lenta ao banco de dados ('select * from medicos...'),
  // nós lemos os dados que já estão "tatuados" no token do usuário (user_metadata).
  // Isso faz o login ser instantâneo.
  const montarPerfilRapido = (usuarioSupabase) => {
    setUser(usuarioSupabase);
    
    const meta = usuarioSupabase.user_metadata || {};
    
    // Monta o objeto 'profile' que o resto do site vai usar
    setProfile({
      id: usuarioSupabase.id,
      email: usuarioSupabase.email,
      // Se não tiver 'role' definida, assumimos 'paciente' por segurança
      type: meta.role || 'paciente', 
      nome_completo: meta.full_name
    });
  };

  // FUNÇÃO: Logout
  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  };

  // Objeto com tudo que o contexto fornece para o site
  const values = {
    user,
    profile,
    loading,
    signOut
  };

  return (
    // O Provider envolve toda a aplicação (children) e distribui os valores
    <AuthContext.Provider value={values}>
      {children}
    </AuthContext.Provider>
  );
}

// HOOK PERSONALIZADO:
// Serve para facilitar o uso. Em vez de importar useContext e AuthContext em todo arquivo,
// basta importar useAuth().
export function useAuth() {
  return useContext(AuthContext);
}