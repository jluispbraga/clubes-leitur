export interface Club {
  id: string;
  nome: string;
  categoria: string;
  status: "Ativo" | "Inativo" | "Suspenso";
  membrosAtivos: number;
  diasEncontro: string[];
  horario: string;
  local: string;
  livroAtual: {
    titulo: string;
  };
  coordenador: string;
}

export interface FormState {
  nome: string;
  categoria: string;
  diasEncontro: string[];
  horario: string;
  local: string;
  coordenador: string;
  livroAtualTitulo: string;
  errors: {
    nome?: string;
    categoria?: string;
    diasEncontro?: string;
    horario?: string;
    local?: string;
    coordenador?: string;
    livroAtualTitulo?: string;
  };
}

export type FormAction =
  | { type: "SET_FIELD"; field: keyof Omit<FormState, "errors">; value: any }
  | { type: "SET_ERROR"; field: keyof FormState["errors"]; error?: string }
  | { type: "RESET" };
