# 💡 NhovaX - Dicas de Desenvolvimento

## Para Desenvolvedores

Bem-vindo ao guia de desenvolvimento do NhovaX! Este documento contém dicas, padrões e melhores práticas para trabalhar com o projeto.

---

## 🏗️ Estrutura de Projeto

```
src/
├── app/                  # Next.js App Router
│   ├── (main)/          # Rotas autenticadas
│   ├── admin/           # Painel administrativo
│   ├── api/             # Rotas de API
│   ├── auth/            # Autenticação
│   └── layout.tsx       # Layout raiz
├── components/          # Componentes React
├── db/                  # Database
│   ├── schema.ts        # Drizzle schema
│   └── seed.ts          # Dados iniciais
├── lib/                 # Utilitários
│   ├── auth.ts          # JWT & autenticação
│   └── errors.ts        # Tratamento de erros
└── middleware/          # Middleware do Next.js
```

---

## 📝 Convenções de Código

### Nomenclatura de Ficheiros
- Componentes: `PascalCase` (ex: `UserCard.tsx`)
- Páginas: `lowercase` com "/" (ex: `/admin/users`)
- Utilitários: `camelCase` (ex: `authUtils.ts`)
- Tipos: `PascalCase` em `types.ts` ou `.types.ts`

### Nomenclatura de Variáveis
```typescript
// Componentes
const UserProfile = () => {}

// Variáveis
const userName = "João"
const isLoading = true
const MAX_ITEMS = 100

// Funções
const formatDate = (date: Date) => {}
const handleClick = () => {}
const fetchUsers = async () => {}
```

### Imports
```typescript
// 1. Bibliotecas externas
import React from 'react'
import { useState } from 'react'

// 2. Componentes locais
import UserCard from '@/components/UserCard'

// 3. Utilitários e tipos
import { formatDate } from '@/lib/utils'
import type { User } from '@/db/schema'
```

---

## 🔐 Segurança

### Checklist de Segurança para Novas Features

- [ ] Validar entrada do utilizador
- [ ] Usar prepared statements (Drizzle ORM faz isto)
- [ ] Verificar permissões (`isAdmin`, `canManageSEO`)
- [ ] Usar HTTPS em produção
- [ ] Sanitizar outputs
- [ ] Rate limiting em rotas críticas
- [ ] Logar ações sensíveis
- [ ] Testar CORS
- [ ] Usar variaáveis de ambiente para secrets

### Exemplo Seguro
```typescript
// ❌ ERRADO
const user = await db.select().from(users)
  .where(sql`username = '${username}'`)

// ✅ CORRETO
const user = await db.select().from(users)
  .where(eq(users.username, username))
```

---

## 🗄️ Database

### Drizzle ORM - Queries Comuns

```typescript
import { db } from '@/db'
import { users, eq, like, desc } from '@/db/schema'

// SELECT
const allUsers = await db.select().from(users)
const byId = await db.select().from(users)
  .where(eq(users.id, 1))

// WHERE
const admins = await db.select().from(users)
  .where(eq(users.role, 'admin'))

// LIKE
const search = await db.select().from(users)
  .where(like(users.name, `%john%`))

// ORDER BY
const recent = await db.select().from(users)
  .orderBy(desc(users.createdAt))
  .limit(10)

// INSERT
const [newUser] = await db.insert(users)
  .values({
    name: 'João',
    email: 'joao@example.com',
  })
  .returning()

// UPDATE
await db.update(users)
  .set({ bio: 'New bio' })
  .where(eq(users.id, 1))

// DELETE
await db.delete(users)
  .where(eq(users.id, 1))
```

### Migrações
```bash
# Após mudar schema.ts
npm run db:push

# Ver estado
npm run db:studio

# Drop e resync (cuidado!)
npm run db:reset
```

---

## 🔐 Autenticação

### JWT - Como Funciona

```typescript
// LOGIN
const [user] = await db.select().from(users)
  .where(eq(users.email, email))

const token = createToken(user.id, user.role)
// token = JWT signed com JWT_SECRET

// MIDDLEWARE
const session = await getSession()
// verifyToken() → decoda JWT → verifica assinatura

// PROTEÇÃO DE ROTA
if (!session) redirect('/login')
if (session.role !== 'admin') redirect('/unauthorized')
```

### Criar Permissões Novas

```typescript
// 1. Adicione ao schema
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  canModerate: boolean('can_moderate').default(false),
  // ...
})

// 2. Migre
npm run db:push

// 3. Use em rotas
if (!session || !session.user.canModerate) {
  return new Response('Forbidden', { status: 403 })
}
```

---

## 🎨 Componentes React

### Padrão de Componente

```typescript
'use client' // Se usar hooks

import { useState } from 'react'
import type { ReactNode } from 'react'

interface UserCardProps {
  user: {
    id: number
    name: string
    email: string
  }
  onSelect?: (userId: number) => void
}

export default function UserCard({ 
  user, 
  onSelect 
}: UserCardProps) {
  const [isSelected, setIsSelected] = useState(false)

  const handleClick = () => {
    setIsSelected(!isSelected)
    onSelect?.(user.id)
  }

  return (
    <div onClick={handleClick} className="...">
      <p>{user.name}</p>
    </div>
  )
}
```

### Componentes Server vs Client

```typescript
// ✅ Server Component (padrão)
export default async function Page() {
  const data = await db.select().from(users)
  return <ClientComponent data={data} />
}

// ✅ Client Component (com 'use client')
'use client'
import { useState } from 'react'
export default function ClientComponent({ data }) {
  const [count, setCount] = useState(0)
  return <>{count}</>
}
```

---

## 🧪 Testes

### Testes Manuais vs Automatizados

```typescript
// ❌ Teste manual (não recomendado)
// Abrir browser, clicar, verificar

// ✅ Teste automatizado (recomendado)
import { test, expect } from '@playwright/test'

test('login succeeds', async ({ page }) => {
  await page.goto('/login')
  await page.fill('input[type="email"]', 'test@test.com')
  await page.fill('input[type="password"]', 'pass123')
  await page.click('button[type="submit"]')
  await expect(page).toHaveURL('/home')
})
```

### Checklist de Teste
- [ ] Teste em desktop
- [ ] Teste em mobile
- [ ] Teste com JS desativado
- [ ] Teste performance
- [ ] Teste segurança

---

## 📊 SEO Manager Development

### Adicionar Nova Página ao SEO Manager

```typescript
// 1. Seed: adicione em src/app/api/seed/route.ts
const seoPages = [
  {
    page: "nova-pagina",
    title: "Título da Nova Página",
    description: "Descrição para search engines",
    // ...
  }
]

// 2. Usar em página
import { seoSettings } from '@/db/schema'
const config = await db.select()
  .from(seoSettings)
  .where(eq(seoSettings.page, 'nova-pagina'))
```

### Criar Validação SEO Customizada

```typescript
// Em SEOManagerClient.tsx, edite calcScore()
const calcScore = (s: SEOSetting) => {
  let score = 0
  
  // Meta title: 30-60 chars = max 25 pontos
  if (s.title && s.title.length >= 30 && s.title.length <= 60) {
    score += 25
  } else if (s.title) {
    score += 10
  }
  
  // Meta description: 120-160 chars = max 25 pontos
  if (s.description && s.description.length >= 120 && s.description.length <= 160) {
    score += 25
  }
  
  return score
}
```

---

## 🚀 Performance

### Otimizações Implementadas
- ✅ Image optimization com Next.js
- ✅ Code splitting automático
- ✅ Server-side rendering quando possível
- ✅ Caching de queries DB
- ✅ Lazy loading de componentes

### Como Melhorar Mais
```typescript
// Lazy load componentes pesados
const HeavyComponent = dynamic(
  () => import('@/components/Heavy'),
  { loading: () => <Skeleton /> }
)

// Memoizar componentes
import { memo } from 'react'
export default memo(UserCard)

// Usar useCallback para funções
const handleClick = useCallback(() => {
  // ...
}, [dependency])
```

---

## 🐛 Debugging

### Dicas de Debug

```typescript
// 1. Console logs (depois remover)
console.log('Debug:', value)

// 2. Network tab (F12 → Network)
// Verificar status codes, payloads, tempo

// 3. DevTools do React
// Instale React DevTools extension

// 4. Drizzle Studio
npm run db:studio
// Abra http://localhost:3000/api/drizzle-studio

// 5. Logs do servidor
npm run dev
// Verifique o terminal para erros

// 6. Error boundary
try {
  // ...
} catch (error) {
  console.error('Error:', error)
  return <ErrorPage />
}
```

---

## 📦 Deploy

### Preparar para Produção

```bash
# 1. Build e teste
npm run build
npm run start

# 2. Verificar variáveis de ambiente
# Todas variáveis em .env.local devem estar definidas

# 3. Database
# Backup antes de migrar
# Certifique-se que DATABASE_URL aponta para produção

# 4. Secrets
# Gere novo JWT_SECRET
openssl rand -base64 32

# 5. CORS e SSL
# Configure domínio em next.config.ts
# Force HTTPS
```

### Vercel Deployment

```bash
# 1. Push para GitHub
git push origin main

# 2. Conecte no Vercel
# Importar repo → configurar env vars → deploy

# 3. Verificar
https://seu-dominio.com
```

---

## 🤝 Contribuindo

### Workflow de Contribuição

1. **Fork** o repositório
2. **Clone** localmente
3. **Branch**: `git checkout -b feature/MinhaFeature`
4. **Código**: Siga as convenções acima
5. **Teste**: `npm run test`
6. **Commit**: `git commit -m "Add MinhaFeature"`
7. **Push**: `git push origin feature/MinhaFeature`
8. **PR**: Abra Pull Request com descrição

### Mensagens de Commit
```
Formato: [TYPE] Descrição curta

Tipos:
feat:    Nova feature
fix:     Corrigir bug
refactor: Refatorar código
docs:    Atualizar documentação
test:    Adicionar testes
chore:   Outras mudanças

Exemplos:
feat: Add SEO Manager para página de blog
fix: Corrigir erro de login com 2FA
docs: Atualizar README com instrução deploy
```

---

## 📚 Recursos Úteis

- [Next.js Docs](https://nextjs.org/docs)
- [Drizzle ORM](https://orm.drizzle.team)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [PostgreSQL](https://www.postgresql.org)

---

## ❓ FAQ Desenvolvimento

### P: Como adicionar nova página?
R: Crie `src/app/(main)/nova-pagina/page.tsx`

### P: Como proteger rota com autenticação?
R: Use `const session = await getSession()` no page.tsx

### P: Como usar dados do DB?
R: Import `db` e use Drizzle ORM queries

### P: Como testar API?
R: Use Postman, curl, ou fetch no console

### P: Posso usar biblioteca X?
R: Sim! Execute `npm install X` e verifique compatibilidade

---

## 🎯 Checklist Antes de PR

- [ ] Código segue convenções
- [ ] Sem console.log ou debug code
- [ ] TypeScript sem erros
- [ ] Testado em desktop e mobile
- [ ] Sem quebra de features existentes
- [ ] Documentação atualizada
- [ ] Commit messages claras

---

Boa sorte no desenvolvimento! 🚀

Se tiver dúvidas, abra uma issue no GitHub.
