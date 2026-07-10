# 🚀 NhovaX - Quick Start Guide

## ⚡ Começar em 5 minutos

### 1️⃣ Preparação

```bash
# Clone o projeto
git clone <repo-url>
cd develop-nhovax-platform-with-seo

# Instale dependências
npm install
```

### 2️⃣ Configuração do Banco de Dados

```bash
# Crie o ficheiro .env.local
cp .env.example .env.local

# Edite .env.local e configure:
# - DATABASE_URL: sua conexão PostgreSQL
# - JWT_SECRET: gere com `openssl rand -base64 32`
```

### 3️⃣ Inicialize a Base de Dados

```bash
# Execute as migrações
npm run db:push

# Execute o seed com dados de demo
curl -X POST http://localhost:3000/api/seed
```

### 4️⃣ Inicie o servidor

```bash
npm run dev
```

Acesse: **http://localhost:3000**

---

## 🔑 Login com Estas Contas

### Admin Completo
```
📧 Email: admin@nhovax.com
🔐 Senha: Admin@NhovaX2024
🎯 Acesso: Tudo
```

### Gestor de SEO
```
📧 Email: admin.seo@nhovax.com
🔐 Senha: AdminSEO@2024
🎯 Acesso: Painel SEO em /admin/seo
```

### Utilizador Demo
```
📧 Email: demo@nhovax.com
🔐 Senha: Demo@NhovaX2024
🎯 Acesso: Criador verificado
```

---

## 📍 Páginas Principais

| Rota | Descrição | Acesso |
|------|-----------|--------|
| `/home` | Feed principal | Autenticado |
| `/live` | Lives ao vivo | Autenticado |
| `/explore` | Descobrir conteúdo | Autenticado |
| `/profile` | Meu perfil | Autenticado |
| `/messages` | Mensagens diretas | Autenticado |
| `/admin` | Dashboard admin | Admin |
| `/admin/seo` | 🎯 Gestor de SEO | Admin SEO |
| `/login` | Iniciar sessão | Público |
| `/register` | Criar conta | Público |

---

## 🎯 Testar o SEO Manager

1. Acesse `/admin/seo` com credenciais de admin
2. Veja a lista de páginas à esquerda
3. Clique numa página para editar
4. Configure:
   - Title (meta title)
   - Description (meta description)
   - Keywords
   - Open Graph tags
   - Dados estruturados
5. Clique em **Guardar**
6. Veja o score de SEO atualizado

### Score de SEO
- 🟢 Verde (80+): Excelente
- 🟡 Amarelo (60-79): Bom
- 🔴 Vermelho (<60): Precisa melhorar

---

## 🛠️ Troubleshooting Rápido

### ❌ Erro: "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### ❌ Erro de conexão com BD
```bash
# Verificar conexão
psql $DATABASE_URL -c "SELECT 1"

# Se falhar, verificar:
# 1. PostgreSQL está a correr?
# 2. Credenciais corretas em .env.local?
# 3. Base de dados existe?
```

### ❌ Erro ao fazer login
```bash
# Refazer o seed
curl -X POST http://localhost:3000/api/seed
```

### ❌ Porta 3000 já em uso
```bash
npm run dev -- -p 3001
```

---

## 📚 Estrutura de Ficheiros Importantes

```
src/
├── app/admin/seo/           👈 SEO Manager
├── db/schema.ts             👈 Modelo de dados
├── app/api/seo/route.ts     👈 API SEO
└── lib/auth.ts              👈 Autenticação
```

---

## ✅ Checklist de Setup

- [ ] Node.js 18+ instalado
- [ ] PostgreSQL a correr
- [ ] `.env.local` configurado
- [ ] `npm install` concluído
- [ ] `npm run db:push` concluído
- [ ] Seed executado com sucesso
- [ ] `npm run dev` a funcionar
- [ ] Consegue fazer login em `/login`
- [ ] Consegue aceder a `/admin/seo` como admin
- [ ] Consegue editar configurações de SEO

---

## 🎉 Pronto!

Parabéns! NhovaX está funcionando localmente.

Explore:
- Feed social em `/home`
- Lives em `/live`
- Admin em `/admin`
- SEO Manager em `/admin/seo`

Bom divertimento! 🚀

---

**Dúvidas?** Verifique o README.md para documentação completa.
