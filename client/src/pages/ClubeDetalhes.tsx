import { useRoute } from "wouter";
import DetalhesClube from "@/components/DetalhesClube";

export default function ClubeDetalhes() {
  const [match, params] = useRoute("/clube/:id");

  if (!match || !params?.id) {
    return null;
  }

  return <DetalhesClube id={params.id} />;
}
