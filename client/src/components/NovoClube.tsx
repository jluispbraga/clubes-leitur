import { useReducer, useState } from "react";
import { useClubs } from "@/contexts/ClubContext";
import { FormState, FormAction } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Link, useLocation } from "wouter";
import { ChevronLeft } from "lucide-react";

const CATEGORIAS = [
  "Fantasia",
  "Ficção Científica",
  "Suspense",
  "Clássicos",
  "Romance",
  "Terror",
  "Literatura Nacional",
  "Biografia",
  "Poesia",
  "Distopia",
  "Aventura",
  "Drama",
];

const DIAS_SEMANA = [
  "Segunda",
  "Terça",
  "Quarta",
  "Quinta",
  "Sexta",
  "Sábado",
  "Domingo",
];

const initialFormState: FormState = {
  nome: "",
  categoria: "",
  diasEncontro: [],
  horario: "",
  local: "",
  coordenador: "",
  livroAtualTitulo: "",
  errors: {},
};

function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case "SET_FIELD":
      return {
        ...state,
        [action.field]: action.value,
        errors: {
          ...state.errors,
          [action.field]: undefined,
        },
      };
    case "SET_ERROR":
      return {
        ...state,
        errors: {
          ...state.errors,
          [action.field]: action.error,
        },
      };
    case "RESET":
      return initialFormState;
    default:
      return state;
  }
}

export default function NovoClube() {
  const [formState, dispatch] = useReducer(formReducer, initialFormState);
  const { addClub } = useClubs();
  const [, navigate] = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    let isValid = true;

    if (!formState.nome.trim() || formState.nome.length < 3) {
      dispatch({
        type: "SET_ERROR",
        field: "nome",
        error: "Nome deve ter pelo menos 3 caracteres",
      });
      isValid = false;
    }

    if (!formState.categoria) {
      dispatch({
        type: "SET_ERROR",
        field: "categoria",
        error: "Selecione uma categoria",
      });
      isValid = false;
    }

    if (formState.diasEncontro.length === 0) {
      dispatch({
        type: "SET_ERROR",
        field: "diasEncontro",
        error: "Selecione pelo menos um dia de encontro",
      });
      isValid = false;
    }

    if (!formState.horario) {
      dispatch({
        type: "SET_ERROR",
        field: "horario",
        error: "Informe o horário",
      });
      isValid = false;
    }

    if (!formState.local.trim()) {
      dispatch({
        type: "SET_ERROR",
        field: "local",
        error: "Informe o local",
      });
      isValid = false;
    }

    if (!formState.coordenador.trim()) {
      dispatch({
        type: "SET_ERROR",
        field: "coordenador",
        error: "Informe o coordenador",
      });
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      addClub({
        nome: formState.nome,
        categoria: formState.categoria,
        diasEncontro: formState.diasEncontro,
        horario: formState.horario,
        local: formState.local,
        coordenador: formState.coordenador,
        livroAtual: {
          titulo: formState.livroAtualTitulo,
        },
        status: "Ativo",
        membrosAtivos: 0,
      });

      dispatch({ type: "RESET" });
      navigate("/");
    } catch (error) {
      console.error("Erro ao adicionar clube:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleDiaEncontro = (dia: string) => {
    const novosDias = formState.diasEncontro.includes(dia)
      ? formState.diasEncontro.filter((d) => d !== dia)
      : [...formState.diasEncontro, dia];

    dispatch({
      type: "SET_FIELD",
      field: "diasEncontro",
      value: novosDias,
    });
  };

  const isFormValid =
    formState.nome.length >= 3 &&
    formState.categoria &&
    formState.diasEncontro.length > 0 &&
    formState.horario &&
    formState.local &&
    formState.coordenador;

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-2xl">
        <Link href="/">
          <Button variant="ghost" className="mb-6 gap-2">
            <ChevronLeft className="h-4 w-4" />
            Voltar para Lista
          </Button>
        </Link>

        <Card className="p-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Novo Clube de Leitura
          </h1>
          <p className="text-muted-foreground mb-8">
            Preencha os dados abaixo para criar um novo clube
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nome */}
            <div>
              <Label htmlFor="nome" className="text-foreground font-semibold">
                Nome do Clube *
              </Label>
              <Input
                id="nome"
                placeholder="Ex: Clube de Ficção Científica"
                value={formState.nome}
                onChange={(e) =>
                  dispatch({
                    type: "SET_FIELD",
                    field: "nome",
                    value: e.target.value,
                  })
                }
                className="mt-2"
              />
              {formState.errors.nome && (
                <p className="text-destructive text-sm mt-1">
                  {formState.errors.nome}
                </p>
              )}
            </div>

            {/* Categoria */}
            <div>
              <Label
                htmlFor="categoria"
                className="text-foreground font-semibold"
              >
                Categoria *
              </Label>
              <Select
                value={formState.categoria}
                onValueChange={(value) =>
                  dispatch({
                    type: "SET_FIELD",
                    field: "categoria",
                    value,
                  })
                }
              >
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Selecione uma categoria" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIAS.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {formState.errors.categoria && (
                <p className="text-destructive text-sm mt-1">
                  {formState.errors.categoria}
                </p>
              )}
            </div>

            {/* Dias de Encontro */}
            <div>
              <Label className="text-foreground font-semibold mb-3 block">
                Dias de Encontro *
              </Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {DIAS_SEMANA.map((dia) => (
                  <label
                    key={dia}
                    className="flex items-center gap-2 cursor-pointer p-2 rounded border border-border hover:bg-accent transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={formState.diasEncontro.includes(dia)}
                      onChange={() => toggleDiaEncontro(dia)}
                      className="cursor-pointer"
                    />
                    <span className="text-sm">{dia}</span>
                  </label>
                ))}
              </div>
              {formState.errors.diasEncontro && (
                <p className="text-destructive text-sm mt-2">
                  {formState.errors.diasEncontro}
                </p>
              )}
            </div>

            {/* Horário */}
            <div>
              <Label htmlFor="horario" className="text-foreground font-semibold">
                Horário *
              </Label>
              <Input
                id="horario"
                type="time"
                value={formState.horario}
                onChange={(e) =>
                  dispatch({
                    type: "SET_FIELD",
                    field: "horario",
                    value: e.target.value,
                  })
                }
                className="mt-2"
              />
              {formState.errors.horario && (
                <p className="text-destructive text-sm mt-1">
                  {formState.errors.horario}
                </p>
              )}
            </div>

            {/* Local */}
            <div>
              <Label htmlFor="local" className="text-foreground font-semibold">
                Local *
              </Label>
              <Input
                id="local"
                placeholder="Ex: Sala de Leitura 1, Online"
                value={formState.local}
                onChange={(e) =>
                  dispatch({
                    type: "SET_FIELD",
                    field: "local",
                    value: e.target.value,
                  })
                }
                className="mt-2"
              />
              {formState.errors.local && (
                <p className="text-destructive text-sm mt-1">
                  {formState.errors.local}
                </p>
              )}
            </div>

            {/* Coordenador */}
            <div>
              <Label
                htmlFor="coordenador"
                className="text-foreground font-semibold"
              >
                Coordenador *
              </Label>
              <Input
                id="coordenador"
                placeholder="Nome do coordenador"
                value={formState.coordenador}
                onChange={(e) =>
                  dispatch({
                    type: "SET_FIELD",
                    field: "coordenador",
                    value: e.target.value,
                  })
                }
                className="mt-2"
              />
              {formState.errors.coordenador && (
                <p className="text-destructive text-sm mt-1">
                  {formState.errors.coordenador}
                </p>
              )}
            </div>

            {/* Livro Atual */}
            <div>
              <Label
                htmlFor="livroAtualTitulo"
                className="text-foreground font-semibold"
              >
                Livro Atual (Opcional)
              </Label>
              <Input
                id="livroAtualTitulo"
                placeholder="Título do livro em leitura"
                value={formState.livroAtualTitulo}
                onChange={(e) =>
                  dispatch({
                    type: "SET_FIELD",
                    field: "livroAtualTitulo",
                    value: e.target.value,
                  })
                }
                className="mt-2"
              />
            </div>

            {/* Botões */}
            <div className="flex gap-4 pt-6">
              <Button
                type="submit"
                disabled={!isFormValid || isSubmitting}
                className="flex-1"
              >
                {isSubmitting ? "Criando..." : "Criar Clube"}
              </Button>
              <Link href="/">
                <Button type="button" variant="outline" className="flex-1">
                  Cancelar
                </Button>
              </Link>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
