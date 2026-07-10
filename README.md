# 🎬 NhovaX - Plataforma Social de Lives

Bem-vindo ao **NhovaX**, uma plataforma social inovadora para streaming ao vivo, criadores de conteúdo e comunidades. Inspirada em plataformas como TikTok e YouTube Live, mas focada em transmissões ao vivo e interação comunitária.

## ✨ Principais Características

- 📱 **Feed Social**: Partilhe posts, stories e reels
- 🎥 **Streaming Ao Vivo**: Transmita em tempo real com chat interativo
- 👥 **Comunidades**: Crie e gerencie grupos de interessados
- 💰 **Monetização**: Sistema de gifts, subscrições e doações
- 📊 **Analytics**: Dashboard de estatísticas para criadores
- 🎯 **SEO Manager**: Gestor integrado de SEO na plataforma
- 🔐 **Autenticação Segura**: JWT + bcrypt para máxima segurança

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL com Drizzle ORM
- **Styling**: Tailwind CSS
- **UI Components**: Lucide React Icons
- **Authentication**: JWT + bcryptjs
- **Charts**: Recharts para analytics

## 📋 Pré-requisitos

- Node.js 18+
- PostgreSQL 12+
- npm ou yarn

## 🚀 Instalação

### 1. Clone o repositório

```bash
git clone <repo-url>
cd develop-nhovax-platform-with-seo
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um ficheiro `.env.local` na raiz do projeto:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/nhovax"
NEXT_PUBLIC_API_URL="http://localhost:3000"
JWT_SECRET="your-secret-key-change-in-production"
```

### 4. Crie a base de dados

```bash
npm run db:push
```

### 5. Execute o seed da base de dados

```bash
curl -X POST http://localhost:3000/api/seed
```

Ou abra em browser: `http://localhost:3000/api/seed`

## 📝 Credenciais de Demo

Após executar o seed, use estas credenciais:

### Admin (Acesso Total)
- **Email**: admin@nhovax.com
- **Password**: Admin@NhovaX2024
- **Permissões**: Dashboard admin, gestão de utilizadores, SEO manager

### Admin SEO (Gestor de SEO)
- **Email**: admin.seo@nhovax.com
- **Password**: AdminSEO@2024
- **Permissões**: Acesso exclusivo ao gestor de SEO

### Utilizador Demo
- **Email**: demo@nhovax.com
- **Password**: Demo@NhovaX2024
- **Permissões**: Criador verificado, acesso completo

### Outros Utilizadores
Veja o ficheiro de seed para mais credenciais de teste.

## 🎯 Funcionalidades Principais

### Para Utilizadores Comuns
- ✅ Criar conta e perfil
- ✅ Seguir/deixar de seguir criadores
- ✅ Interagir com posts (likes, comentários, partilhas)
- ✅ Assistir a lives ao vivo
- ✅ Enviar gifts e suporte
- ✅ Gerir mensagens diretas
- ✅ Ver notificações personalizadas

### Para Criadores
- ✅ Dashboard de criador
- ✅ Transmitir ao vivo
- ✅ Analytics em tempo real
- ✅ Sistema de subscrições
- ✅ Gerenciar ganhos
- ✅ Criar conteúdo (posts, stories, reels)

### Para Administradores
- ✅ Dashboard administrativo completo
- ✅ Gestão de utilizadores
- ✅ Gestão de lives
- ✅ Analytics da plataforma
- ✅ **SEO Manager**: Configurar metadados, Open Graph, dados estruturados

## 🔐 Segurança & SEO

### SEO Manager Integrado
O NhovaX inclui um gestor de SEO completo no dashboard administrativo:

**Página**: `/admin/seo`

**Funcionalidades**:
- 📝 Gerenciar títulos e descrições de página
- 🖼️ Configurar imagens Open Graph
- 🏷️ Adicionar keywords e tags
- 🤖 Dados estruturados (Schema.org)
- 📊 Score de SEO automático (0-100)
- 🔄 URL canônicas
- 🚫 Controle de robots.txt

### Permissões
- Apenas utilizadores com `canManageSEO: true` podem aceder
- Admins têm acesso completo
- Logs de alterações automáticos

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── (main)/           # Páginas autenticadas
│   │   ├── home/         # Feed principal
│   │   ├── live/         # Transmissões ao vivo
│   │   ├── explore/      # Descobrir conteúdo
│   │   ├── messages/     # Mensagens diretas
│   │   ├── notifications/# Notificações
│   │   └── profile/      # Perfil do utilizador
│   ├── admin/            # Painel administrativo
│   │   ├── seo/          # 🎯 Gestor de SEO
│   │   ├── users/        # Gestão de utilizadores
│   │   ├── stats/        # Estatísticas
│   │   └── content/      # Gestão de conteúdo
│   ├── api/              # Rotas API
│   │   ├── auth/         # Autenticação
│   │   ├── posts/        # Posts
│   │   ├── livestreams/  # Lives
│   │   ├── seo/          # SEO Manager API
│   │   └── seed/         # Seed da base de dados
│   ├── login/            # Página de login
│   └── register/         # Página de registo
├── components/           # Componentes reutilizáveis
├── db/
│   ├── schema.ts         # Schema Drizzle
│   └── seed.ts           # Dados de seed
└── lib/
    └── auth.ts           # Lógica de autenticação
```

## 🚀 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build
npm run build

# Produção
npm start

# Linting
npm run lint

# Type check
npm run typecheck

# Migrações do banco de dados
npm run db:push
npm run db:pull
npm run db:studio
```

## 📚 Documentação da API

### Autenticação
- `POST /api/auth/register` - Criar conta
- `POST /api/auth/login` - Iniciar sessão
- `POST /api/auth/logout` - Terminar sessão
- `GET /api/auth/me` - Dados do utilizador atual

### Posts
- `GET /api/posts` - Listar posts
- `POST /api/posts` - Criar post
- `GET /api/posts/[id]` - Detalhes do post

### Lives
- `GET /api/livestreams` - Listar lives
- `POST /api/livestreams` - Criar live
- `GET /api/livestreams/[id]` - Detalhes da live

### SEO
- `GET /api/seo` - Listar configurações SEO
- `POST /api/seo` - Atualizar/criar configuração
- `GET /api/seo/[page]` - Detalhes de página

### Utilizadores
- `GET /api/users` - Listar utilizadores
- `GET /api/users/[id]` - Perfil do utilizador
- `PATCH /api/users/[id]` - Atualizar perfil

## 🐛 Troubleshooting

### Erro de conexão com BD
```bash
# Verificar string de conexão em .env.local
# Confirmar que PostgreSQL está a correr
psql $DATABASE_URL -c "SELECT 1"
```

### Erro ao fazer seed
```bash
# Limpar dados antigos
npm run db:reset

# Tentar novamente
curl -X POST http://localhost:3000/api/seed
```

### Erro de JWT
```bash
# Gerar novo JWT_SECRET
openssl rand -base64 32
# Atualizar em .env.local
```

## 🎨 Cores da Marca NhovaX

- **Primary Blue**: #5656F6
- **Secondary Purple**: #D946EF
- **Success Green**: #22C55E
- **Warning Orange**: #FF5733
- **Dark BG**: #0F0F13
- **Card BG**: #1E1E26

## 📞 Suporte & Comunidade

- **Issues**: Reporte bugs no GitHub
- **Discussions**: Compartilhe ideias e sugestões
- **Wiki**: Documentação técnica detalhada

## 📄 Licença

Este projeto é fornecido como-está para fins educacionais e comerciais.

## 🙏 Agradecimentos

Desenvolvido com ❤️ para a comunidade criadora portuguesa e moçambicana.

---

**Versão**: 1.0.0  
**Última atualização**: 2024  
**Status**: Em desenvolvimento ativo ✅
