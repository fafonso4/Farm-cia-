# 🧪 NhovaX - Testing Guide

## Guia de Teste da Plataforma

### ✅ Verificações Iniciais

- [ ] PostgreSQL está a correr
- [ ] `.env.local` está configurado
- [ ] `npm install` foi executado
- [ ] `npm run db:push` foi executado
- [ ] Seed foi executado com sucesso
- [ ] `npm run dev` está a funcionar em http://localhost:3000

---

## 🔑 Testes de Autenticação

### Teste 1: Login Admin
```
1. Abra http://localhost:3000/login
2. Email: admin@nhovax.com
3. Password: Admin@NhovaX2024
4. ✅ Deve redirecionar para /home
5. ✅ Nome de utilizador deve aparecer no sidebar
```

### Teste 2: Login Admin SEO
```
1. Faça logout (clique no menu de utilizador)
2. Vá para /login
3. Email: admin.seo@nhovax.com
4. Password: AdminSEO@2024
5. ✅ Deve redirecionar para /home
6. ✅ Deve ter acesso a /admin/seo
```

### Teste 3: Login Utilizador Demo
```
1. Faça logout
2. Vá para /login
3. Email: demo@nhovax.com
4. Password: Demo@NhovaX2024
5. ✅ Deve ter acesso a /home
6. ✅ Deve ter badge de criador
```

### Teste 4: Registo Nova Conta
```
1. Vá para http://localhost:3000/register
2. Preencha: Nome, Email, Password
3. Confirme password
4. ✅ Deve criar conta com sucesso
5. ✅ Deve redirecionar para /home
```

---

## 🏠 Testes da Página Home

### Teste 5: Feed de Posts
```
1. Acesse /home
2. Verifique:
   - [ ] Stories aparecem no topo
   - [ ] Posts carregam abaixo
   - [ ] Avatar do utilizador mostra corretamente
   - [ ] Botão de novo post funciona
   - [ ] Botões de like/comment/share funcionam
```

### Teste 6: Criar Post
```
1. Clique no campo de novo post
2. Escreva: "Teste de post via UI"
3. Clique em "Postar"
4. ✅ Post deve aparecer no feed
5. ✅ Contador de posts deve aumentar
```

### Teste 7: Interações
```
1. Clique no ❤️ de um post
2. ✅ Deve vicar vermelho
3. ✅ Contador deve aumentar
4. Clique novamente
5. ✅ Deve descer de novo
```

---

## 🎥 Testes da Página Live

### Teste 8: Lives Ao Vivo
```
1. Acesse /live
2. Verifique:
   - [ ] Lista de lives carrega
   - [ ] Lives "ao vivo" mostram badge LIVE em vermelho
   - [ ] Contador de espectadores mostra
   - [ ] Clique numa live abre detalhes
```

### Teste 9: Stories na Página Live
```
1. No topo de /live deve haver stories
2. Verifique:
   - [ ] Avatar do criador mostra
   - [ ] Ícone LIVE aparece se story está ao vivo
   - [ ] Clique abre o story
```

---

## 🔍 Testes do Explore

### Teste 10: Discover Conteúdo
```
1. Acesse /explore
2. Verifique:
   - [ ] Lista de criadores aparece
   - [ ] Botão "Seguir" funciona
   - [ ] Categorias carregam
   - [ ] Busca funciona
```

---

## 💬 Testes de Mensagens

### Teste 11: Mensagens Diretas
```
1. Acesse /messages
2. Clique em "Nova mensagem"
3. Selecione um utilizador
4. Escreva: "Teste de mensagem"
5. Envie
6. ✅ Mensagem deve aparecer no chat
```

---

## 🔔 Testes de Notificações

### Teste 12: Notificações
```
1. Acesse /notifications
2. Verifique:
   - [ ] Notificações de likes aparecem
   - [ ] Notificações de follows aparecem
   - [ ] Contador no ícone de sino funciona
```

---

## 👤 Testes de Perfil

### Teste 13: Ver Perfil Próprio
```
1. Acesse /profile
2. Verifique:
   - [ ] Avatar aparece
   - [ ] Bio mostra
   - [ ] Contadores de followers/following
   - [ ] Posts do utilizador listados
   - [ ] Botão "Editar Perfil"
```

### Teste 14: Editar Perfil
```
1. Clique em "Editar Perfil"
2. Mude a bio
3. Clique "Guardar"
4. ✅ Bio deve atualizar imediatamente
```

---

## 🛠️ Testes Admin Dashboard

### Teste 15: Admin Dashboard
```
1. Acesse http://localhost:3000/admin (com admin)
2. Verifique:
   - [ ] Menu lateral de admin aparece
   - [ ] Links funcionam:
     - [ ] /admin/users
     - [ ] /admin/stats
     - [ ] /admin/content
     - [ ] /admin/lives
     - [ ] /admin/seo ⭐
```

### Teste 16: Gestão de Utilizadores
```
1. Acesse /admin/users
2. Verifique:
   - [ ] Lista de utilizadores carrega
   - [ ] Pode filtrar por role
   - [ ] Pode ver detalhes
   - [ ] Pode atualizar status
```

### Teste 17: Analytics
```
1. Acesse /admin/stats
2. Verifique:
   - [ ] Gráficos carregam
   - [ ] Dados aparecem corretamente
   - [ ] Filtros funcionam
```

---

## 🎯 **TESTES SEO MANAGER** ⭐

### Teste 18: Acesso ao SEO Manager
```
1. Login como admin ou admin.seo
2. Navegue para http://localhost:3000/admin/seo
3. ✅ Deve abrir o dashboard de SEO
4. ✅ Deve listar páginas à esquerda
```

### Teste 19: Editar Configuração SEO
```
1. Clique numa página na lista esquerda (ex: "home")
2. Edite os campos:
   - [ ] Title (meta title)
   - [ ] Description (meta description)
   - [ ] Keywords
   - [ ] OG Title
   - [ ] OG Description
3. Clique "Guardar"
4. ✅ Deve aparecer mensagem de sucesso
5. ✅ Dados devem persistir ao recarregar
```

### Teste 20: Score de SEO
```
1. Na página de edição
2. Verifique o score que aparece no topo
3. Preencha mais campos
4. ✅ Score deve aumentar
5. Cores devem mudar:
   - [ ] Vermelho (<60)
   - [ ] Amarelo (60-79)
   - [ ] Verde (80+)
```

### Teste 21: Adicionar Nova Página
```
1. Clique "Nova Página"
2. Digite: "blog"
3. Clique "Adicionar"
4. ✅ Nova página deve aparecer na lista
5. ✅ Pode editar configurações
```

### Teste 22: Dados Estruturados
```
1. Em /admin/seo, edite uma página
2. Scroll para "Dados Estruturados"
3. Edite o JSON
4. Clique "Guardar"
5. ✅ Deve validar e guardar
```

### Teste 23: Permissões SEO
```
1. Login como utilizador comum
2. Tente acessar /admin/seo
3. ✅ Deve ser bloqueado/redirecionado
4. Login como admin.seo
5. ✅ Deve ter acesso completo
```

---

## 🔐 Testes de Segurança

### Teste 24: Proteção de Rotas
```
1. Logout (ou abra nova aba privada)
2. Tente acessar /home
3. ✅ Deve redirecionar para /login
4. Tente acessar /admin
5. ✅ Deve redirecionar para /login
```

### Teste 25: Autorização de Admin
```
1. Login como utilizador comum
2. Tente acessar /admin
3. ✅ Deve ser bloqueado
4. Login como admin
5. ✅ Deve ter acesso
```

---

## 📱 Testes Responsivos

### Teste 26: Desktop
```
1. Abra a plataforma em browser desktop (1920x1080)
2. Verifique:
   - [ ] Layout funciona bem
   - [ ] Sidebar visível
   - [ ] Conteúdo legível
```

### Teste 27: Tablet
```
1. Redimensione para 768x1024
2. Verifique:
   - [ ] Sidebar colapsível
   - [ ] Conteúdo adapta-se
   - [ ] Botões clickáveis
```

### Teste 28: Mobile
```
1. Redimensione para 375x667
2. Verifique:
   - [ ] Sidebar vira mobile nav
   - [ ] Touch targets (44px+)
   - [ ] Sem scroll horizontal
```

---

## ⚡ Testes de Performance

### Teste 29: Carregamento de Página
```
1. Abra DevTools (F12)
2. Vá para Aba "Network"
3. Recarregue /home
4. Verifique:
   - [ ] Página carrega em <2s
   - [ ] Main bundle <200KB
   - [ ] Imagens otimizadas
```

### Teste 30: Búsqueda em Tempo Real
```
1. Na página de explorar
2. Comece a digitar
3. ✅ Resultados devem aparecer sem delay
4. ✅ Sem screen freeze
```

---

## 🐛 Testes de Bugs Comuns

### Teste 31: Erro de Conexão BD
```
1. Desligue PostgreSQL
2. Tente fazer login
3. ✅ Deve mostrar erro amigável (não 500 crashing)
4. Liga PostgreSQL novamente
```

### Teste 32: Sessão Expirada
```
1. Login normalmente
2. Espere 1 hora (ou force em DevTools)
3. Tente fazer uma ação
4. ✅ Deve redirecionar para /login
```

---

## ✅ Checklist Final

- [ ] Todos os testes passam
- [ ] Sem erros no console (F12)
- [ ] Sem erros no servidor
- [ ] Responsivo em todos os tamanhos
- [ ] Performance aceitável
- [ ] SEO Manager funciona completamente
- [ ] Contas demo funcionam
- [ ] Admin dashboard acessível
- [ ] Base de dados persiste dados
- [ ] Logout funciona corretamente

---

## 🚀 Pronto para Produção?

Se todos os testes passarem ✅, a plataforma está pronta para:
1. Fazer deploy
2. Configurar domínio
3. Setup SSL/HTTPS
4. Configurar backups
5. Monitoramento

---

**Dúvidas durante testes?** Verifique os logs no console de desenvolvimento (`npm run dev`).

Bom teste! 🎉
