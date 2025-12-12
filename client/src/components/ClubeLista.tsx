import { useClubs } from "@/contexts/ClubContext";
import { Club } from "@/types";
import { Trash2, MapPin, Users, Calendar, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";
import { Link } from "wouter";

interface ClubeListaProps {
  onAddClick?: () => void;
}

export default function ClubeLista({ onAddClick }: ClubeListaProps) {
  const { clubes, loading, deleteClub } = useClubs();
  const [clubToDelete, setClubToDelete] = useState<Club | null>(null);

  const handleDeleteConfirm = (id: string) => {
    deleteClub(id);
    setClubToDelete(null);
  };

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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg text-muted-foreground">Carregando clubes...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Clubes de Leitura
            </h1>
            <p className="text-muted-foreground">
              Explore e gerencie os clubes de leitura disponíveis
            </p>
          </div>
          <Link href="/adicionar">
            <Button className="bg-primary hover:bg-primary/90">
              + Novo Clube
            </Button>
          </Link>
        </div>

        {clubes.length === 0 ? (
          <Card className="p-12 text-center">
            <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-lg text-muted-foreground mb-4">
              Nenhum clube de leitura encontrado
            </p>
            <Link href="/adicionar">
              <Button>Criar Primeiro Clube</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clubes.map((clube) => (
              <Card
                key={clube.id}
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <Link href={`/clube/${clube.id}`}>
                        <h2 className="text-xl font-bold text-foreground hover:text-primary cursor-pointer transition-colors">
                          {clube.nome}
                        </h2>
                      </Link>
                      <p className="text-sm text-muted-foreground mt-1">
                        {clube.categoria}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                        clube.status
                      )}`}
                    >
                      {clube.status}
                    </span>
                  </div>

                  <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>{clube.membrosAtivos} membros ativos</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{clube.diasEncontro.join(", ")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{clube.local}</span>
                    </div>
                    {clube.livroAtual.titulo && (
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4" />
                        <span className="italic">{clube.livroAtual.titulo}</span>
                      </div>
                    )}
                  </div>

                  <div className="border-t pt-4 flex items-center justify-between">
                    <div className="text-xs text-muted-foreground">
                      Coordenador: <span className="font-semibold">{clube.coordenador}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setClubToDelete(clube)}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <AlertDialog open={!!clubToDelete} onOpenChange={(open) => !open && setClubToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir Clube</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir o clube "{clubToDelete?.nome}"? Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex gap-3 justify-end">
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => clubToDelete && handleDeleteConfirm(clubToDelete.id)}
              className="bg-destructive hover:bg-destructive/90"
            >
              Excluir
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
