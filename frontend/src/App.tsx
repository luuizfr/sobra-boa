import { Routes, Route } from "react-router-dom";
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
      <Route path="/entidade/aguardando" element={<AguardandoAprovacao />} />

      {/* Doador */}
      <Route path="/doador" element={<PainelDoador />} />
      <Route path="/doador/publicar" element={<PublicarDoacao />} />
      <Route path="/doador/confirmar" element={<ConfirmarRetirada />} />

      {/* Entidade */}
      <Route path="/entidade/doacoes" element={<DoacoesDisponiveis />} />
      <Route path="/entidade/doacoes/:id" element={<DetalheLote />} />
      <Route path="/entidade/reservas" element={<MinhasReservas />} />

      {/* Comum / Admin */}
      <Route path="/impacto" element={<HistoricoImpacto />} />
      <Route path="/admin/entidades" element={<AdminAprovarEntidades />} />

      <Route path="*" element={<Landing />} />
    </Routes>
  );
}
