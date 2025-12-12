import { useClubs } from "@/contexts/ClubContext";
import { useLayoutEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  MapPin,
  Users,
  Calendar,
  BookOpen,
  Clock,
  User,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Link } from "wouter";

interface DetalhesClubProps {
  id: string;
}

export default function DetalhesClube({ id }: DetalhesClubProps) {
  const { getClubById } = useClubs();
  const clube = getClubById(id);
  const [expandedDescription, setExpandedDescription] = useState(false);
  const [descriptionHeight, setDescriptionHeight] = useState(0);
  const descriptionRef = useRef<HTMLDivElement>(null);

  // useLayoutEffect para medir a altura do conteúdo antes da renderização (Tarefa 14)
  useLayoutEffect(() => {
    if (descriptionRef.current) {
      setDescriptionHeight(descriptionRef.current.scrollHeight);
    }
  }, [clube?.nome]);

  if (!clube) {
    return (
      <div className="min-h-screen bg-background py-8">
        <div className="container">
          <Link href="/">
            <Button variant="ghost" className="mb-6 gap-2">
              <ChevronLeft className="h-4 w-4" />
              Voltar para Lista
            </Button>
          </Link>
          <Card className="p-12 text-center">
            <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-lg text-muted-foreground">
              Clube não encontrado
            </p>
          </Card>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Ativo":
        return "bg-green-100 text-green-800";
      case "Inativo":
        return "bg-red-100 text-red-800";
      case "Suspenso":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-4xl">
        <Link href="/">
          <Button variant="ghost" className="mb-6 gap-2">
            <ChevronLeft className="h-4 w-4" />
            Voltar para Lista
          </Button>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Coluna Principal */}
          <div className="md:col-span-2 space-y-6">
            {/* Header */}
            <Card className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-foreground mb-2">
                    {clube.nome}
                  </h1>
                  <p className="text-lg text-muted-foreground">
                    {clube.categoria}
                  </p>
                </div>
                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
                    clube.status
                  )}`}
                >
                  {clube.status}
                </span>
              </div>

              {/* Descrição Expansível com useLayoutEffect */}
              <div className="border-t pt-6">
                <button
                  onClick={() => setExpandedDescription(!expandedDescription)}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-3"
                >
                  {expandedDescription ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                  <span className="font-semibold">Sobre o Clube</span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{
                    maxHeight: expandedDescription ? `${descriptionHeight}px` : "0",
                  }}
                >
                  <div ref={descriptionRef} className="text-muted-foreground">
                    <p>
                      O clube de leitura <strong>{clube.nome}</strong> é dedicado
                      à exploração de obras do gênero <strong>{clube.categoria}</strong>.
                      Com {clube.membrosAtivos} membros ativos, o grupo se reúne
                      regularmente para discutir e compartilhar experiências de
                      leitura.
                    </p>
                    {clube.livroAtual.titulo && (
                      <p className="mt-3">
                        Atualmente, o clube está lendo{" "}
                        <strong>"{clube.livroAtual.titulo}"</strong>, que promove
                        discussões enriquecedoras entre os participantes.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Card>

            {/* Livro Atual */}
            {clube.livroAtual.titulo && (
              <Card className="p-6 bg-accent/50">
                <div className="flex items-start gap-4">
                  <BookOpen className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      Livro em Leitura
                    </h3>
                    <p className="text-lg text-foreground">
                      {clube.livroAtual.titulo}
                    </p>
                  </div>
                </div>
              </Card>
            )}

            {/* Sessões (Tarefa 13) */}
            <Card className="p-6">
              <h2 className="text-xl font-bold text-foreground mb-4">
                Próximas Sessões
              </h2>
              <div className="space-y-3">
                {clube.diasEncontro.map((dia, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded border border-border hover:bg-accent/50 transition-colors"
                  >
                    <Calendar className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-semibold text-foreground">{dia}</p>
                      <p className="text-sm text-muted-foreground">
                        {clube.horario}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Informações Rápidas */}
            <Card className="p-6">
              <h3 className="font-bold text-foreground mb-4">
                Informações Rápidas
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Membros Ativos
                    </p>
                    <p className="font-bold text-foreground">
                      {clube.membrosAtivos}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Local</p>
                    <p className="font-semibold text-foreground text-sm">
                      {clube.local}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Horário</p>
                    <p className="font-semibold text-foreground">
                      {clube.horario}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Coordenador</p>
                    <p className="font-semibold text-foreground text-sm">
                      {clube.coordenador}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Ações */}
            <Card className="p-6">
              <Link href="/">
                <Button className="w-full" variant="outline">
                  Voltar
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
