# Gerenciador de Clubes de Leitura

Uma aplicação React moderna para gerenciar clubes de leitura com funcionalidades completas de CRUD, validação de formulários e navegação intuitiva.

## 🚀 Funcionalidades

- **Listagem de Clubes**: Visualize todos os clubes em um grid responsivo com informações detalhadas
- **Adicionar Novo Clube**: Formulário completo com validação em tempo real
- **Detalhes do Clube**: Página individual com informações completas e seção expansível
- **Excluir Clube**: Remova clubes com confirmação interativa
- **Navegação Intuitiva**: Navegação entre páginas com Wouter
- **Estado Global**: Gerenciamento de estado com Context API e useReducer

## 🛠️ Stack Tecnológico

- **React 19** - Framework UI
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Estilização
- **shadcn/ui** - Componentes acessíveis
- **Wouter** - Roteamento client-side
- **Vite** - Build tool
- **Lucide React** - Ícones

## 📦 Instalação

### Pré-requisitos
- Node.js 18+ 
- pnpm (ou npm/yarn)

### Passos

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/clubes-leitura.git
cd clubes-leitura
```

2. Instale as dependências:
```bash
pnpm install
```

3. Inicie o servidor de desenvolvimento:
```bash
pnpm dev
```

4. Abra [http://localhost:5173](http://localhost:5173) no seu navegador

## 📁 Estrutura do Projeto

```
clubes-leitura/
├── client/
│   ├── public/
│   │   └── clubes.json          # Dados dos clubes
│   ├── src/
│   │   ├── components/
│   │   │   ├── ClubeLista.tsx   # Listagem de clubes
│   │   │   ├── NovoClube.tsx    # Formulário de adição
│   │   │   └── DetalhesClube.tsx # Página de detalhes
│   │   ├── contexts/
│   │   │   └── ClubContext.tsx  # Context global
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── AdicionarClube.tsx
│   │   │   └── ClubeDetalhes.tsx
│   │   ├── types/
│   │   │   └── index.ts         # Tipos TypeScript
│   │   ├── App.tsx              # Roteamento
│   │   └── main.tsx
│   └── index.html
├── package.json
└── README.md
```

## 🎯 Tarefas Implementadas

✅ Tarefa 1-4: Estrutura básica, estado, consumo de dados e integração  
✅ Tarefa 5-6: Roteamento e navegação  
✅ Tarefa 7-8: Exclusão com confirmação  
✅ Tarefa 9: Navegação ativa  
✅ Tarefa 10: Rota dinâmica para detalhes  
✅ Tarefa 11-12: Validação e useReducer  
✅ Tarefa 13: Rotas aninhadas  
✅ Tarefa 14: useLayoutEffect para otimização  
✅ Tarefa 15: Modal de confirmação  
✅ Tarefa 16: Estado global com Context  

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
pnpm dev

# Build para produção
pnpm build

# Preview da build
pnpm preview

# Verificar tipos TypeScript
pnpm check

# Formatar código
pnpm format
```

## 📝 Exemplo de Uso

### Adicionar um novo clube:
1. Clique no botão "+ Novo Clube"
2. Preencha o formulário com os dados do clube
3. Selecione os dias de encontro
4. Clique em "Criar Clube"

### Visualizar detalhes:
1. Clique no nome do clube na lista
2. Veja informações completas e próximas sessões

### Excluir um clube:
1. Clique no ícone de lixeira no card do clube
2. Confirme a exclusão no modal

## 📄 Licença

MIT

## 👨‍💻 Autor

Desenvolvido com ❤️ para gerenciar clubes de leitura
