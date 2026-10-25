import { Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Landing, Login, Cadastro, AguardandoAprovacao } from "./pages/public";
import { PainelDoador, PublicarDoacao, ConfirmarRetirada } from "./pages/doador";
import { DoacoesDisponiveis, DetalheLote, MinhasReservas } from "./pages/entidade";
import { HistoricoImpacto } from "./pages/comum";
import { AdminAprovarEntidades } from "./pages/admin";

export default function App() {
  return (
    <Routes>
      {/* Públicas */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />

      {/* Entidade aguardando aprovação */}
      <Route path="/entidade/aguardando" element={<ProtectedRoute perfis={["ENTIDADE"]}><AguardandoAprovacao /></ProtectedRoute>} />

      {/* Doador */}
      <Route path="/doador" element={<ProtectedRoute perfis={["DOADOR"]}><PainelDoador /></ProtectedRoute>} />
      <Route path="/doador/publicar" element={<ProtectedRoute perfis={["DOADOR"]}><PublicarDoacao /></ProtectedRoute>} />
      <Route path="/doador/confirmar" element={<ProtectedRoute perfis={["DOADOR"]}><ConfirmarRetirada /></ProtectedRoute>} />

      {/* Entidade */}
      <Route path="/entidade/doacoes" element={<ProtectedRoute perfis={["ENTIDADE"]}><DoacoesDisponiveis /></ProtectedRoute>} />
      <Route path="/entidade/doacoes/:id" element={<ProtectedRoute perfis={["ENTIDADE"]}><DetalheLote /></ProtectedRoute>} />
      <Route path="/entidade/reservas" element={<ProtectedRoute perfis={["ENTIDADE"]}><MinhasReservas /></ProtectedRoute>} />

      {/* Comum / Admin */}
      <Route path="/impacto" element={<ProtectedRoute perfis={["DOADOR", "ENTIDADE", "ADMIN"]}><HistoricoImpacto /></ProtectedRoute>} />
      <Route path="/admin/entidades" element={<ProtectedRoute perfis={["ADMIN"]}><AdminAprovarEntidades /></ProtectedRoute>} />

      <Route path="*" element={<Landing />} />
    </Routes>
  );
}
