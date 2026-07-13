import { NextResponse } from "next/server";
import { db } from "@/db";
import { users, posts, livestreams, seoSettings, groups, stories } from "@/db/schema";
import { hashPassword } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function POST() {
  try {
    // Check if already seeded
    const existing = await db.select({ id: users.id }).from(users).limit(1);
    if (existing.length > 0) {
      return NextResponse.json({ message: "Database already seeded" });
    }

    // Create admin user
    const adminPass = await hashPassword("Admin@NhovaX2024");
    const [admin] = await db.insert(users).values({
      name: "Admin NhovaX",
      username: "admin",
      email: "admin@nhovax.com",
      password: adminPass,
      role: "admin",
      status: "active",
      isVerified: true,
      isCreator: false,
      bio: "Administrador da plataforma NhovaX",
      avatar: "https://ui-avatars.com/api/?name=Admin+NhovaX&background=2563eb&color=fff&size=128",
      followersCount: 0,
      followingCount: 0,
    }).returning();

    // Create admin SEO user
    const adminSEOPass = await hashPassword("AdminSEO@2024");
    const [adminSEO] = await db.insert(users).values({
      name: "Admin SEO",
      username: "admin_seo",
      email: "admin.seo@nhovax.com",
      password: adminSEOPass,
      role: "admin",
      status: "active",
      isVerified: true,
      isCreator: false,
      canManageSEO: true,
      bio: "Gestor de SEO da plataforma NhovaX",
      avatar: "https://ui-avatars.com/api/?name=Admin+SEO&background=7c3aed&color=fff&size=128",
      followersCount: 0,
      followingCount: 0,
    }).returning();

    // Create demo user
    const demoPass = await hashPassword("Demo@NhovaX2024");
    const [demo] = await db.insert(users).values({
      name: "Carlos Oliveira",
      username: "carlosoliveira",
      email: "demo@nhovax.com",
      password: demoPass,
      role: "demo",
      status: "active",
      isVerified: true,
      isCreator: true,
      creatorType: "live_creator",
      creatorLevel: "gold",
      bio: "Apaixonado por tecnologia, viagens e fotografia. 📸✈️",
      location: "Lisboa, Portugal",
      avatar: "https://images.pexels.com/photos/7676402/pexels-photo-7676402.jpeg?auto=compress&cs=tinysrgb&w=128&h=128&fit=crop",
      followersCount: 12000,
      followingCount: 230,
      totalEarnings: "4850.00",
      birthDate: "1995-05-15",
    }).returning();

    // Create additional fake users
    const fakeUsers = [
      { name: "Ana Clara", username: "anaclaraoficial", email: "ana@nhovax.com", isCreator: true, creatorLevel: "diamond" as const, followersCount: 45000, bio: "Criadora de conteúdo 💜" },
      { name: "Bruno Martins", username: "brunomartins", email: "bruno@nhovax.com", isCreator: false, followersCount: 3200, bio: "A vida é feita de momentos ✨" },
      { name: "Rafael Leite", username: "rafaelleite", email: "rafael@nhovax.com", isCreator: true, creatorLevel: "silver" as const, followersCount: 8900, bio: "Bate papo" },
      { name: "Mariana Costa", username: "marianacosta", email: "mariana@nhovax.com", isCreator: false, followersCount: 1500, bio: "Fotógrafa e viajante 📸" },
      { name: "João Silva", username: "joaosilva", email: "joao@nhovax.com", isCreator: false, followersCount: 890, bio: "Tech lover 💻" },
      { name: "Patrícia Alves", username: "patriciaalves", email: "patricia@nhovax.com", isCreator: false, followersCount: 2100, bio: "Lifestyle & wellness 🌿" },
      { name: "Lucas Lima", username: "lucaslima", email: "lucas@nhovax.com", isCreator: true, creatorLevel: "bronze" as const, followersCount: 5400, bio: "Gamer e streamer 🎮" },
      { name: "Gabriela Torres", username: "gabrielatorres", email: "gabriela@nhovax.com", isCreator: false, followersCount: 720, bio: "Artista e designer 🎨" },
    ];

    const createdUsers = [];
    for (const fu of fakeUsers) {
      const pass = await hashPassword("Pass@123456");
      const [u] = await db.insert(users).values({
        name: fu.name,
        username: fu.username,
        email: fu.email,
        password: pass,
        role: "user",
        status: "active",
        isVerified: fu.isCreator,
        isCreator: fu.isCreator,
        creatorLevel: fu.creatorLevel ?? null,
        bio: fu.bio,
        followersCount: fu.followersCount,
        followingCount: Math.floor(Math.random() * 500),
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(fu.name)}&background=${['7c3aed','2563eb','22c55e','ef4444'][Math.floor(Math.random()*4)]}&color=fff&size=128`,
      }).returning();
      createdUsers.push(u);
    }

    // Create posts
    const postData = [
      { content: "A vida é feita de momentos ✨", userId: createdUsers[1].id, isInsano: true, featured: true },
      { content: "Nova tecnologia vai mudar o mundo! 🌍", userId: createdUsers[5].id },
      { content: "Que dia incrível! ☀️", userId: demo.id, isInsano: true },
      { content: "Acabei de fazer uma live incrível! Obrigado a todos 💜", userId: createdUsers[0].id },
      { content: "Explorando novas tecnologias para o projeto 🚀", userId: createdUsers[4].id },
    ];

    for (const p of postData) {
      await db.insert(posts).values({
        userId: p.userId,
        content: p.content,
        type: "text",
        likesCount: Math.floor(Math.random() * 1200),
        commentsCount: Math.floor(Math.random() * 128),
        sharesCount: Math.floor(Math.random() * 75),
        featured: p.featured || false,
        isInsano: p.isInsano || false,
        isPublic: true,
      });
    }

    // Create livestreams
    await db.insert(livestreams).values([
      {
        userId: createdUsers[0].id,
        title: "Jogando e conversando com vocês 💜",
        category: "Talk Show",
        language: "Português",
        status: "live",
        viewersCount: 1200,
        peakViewers: 1500,
        likesCount: 342,
        startedAt: new Date(),
      },
      {
        userId: createdUsers[2].id,
        title: "Bate papo ao vivo",
        category: "Talk",
        language: "Português",
        status: "live",
        viewersCount: 892,
        peakViewers: 1000,
        startedAt: new Date(),
      },
      {
        userId: demo.id,
        title: "Tech Talk - Novidades em IA",
        category: "Technology",
        language: "Português",
        status: "offline",
        viewersCount: 0,
        peakViewers: 3400,
      },
    ]);

    // Create stories
    await db.insert(stories).values([
      { userId: createdUsers[0].id, isLive: true, viewsCount: 1200 },
      { userId: demo.id, isLive: false, viewsCount: 340 },
      { userId: createdUsers[1].id, isLive: false, viewsCount: 220 },
      { userId: createdUsers[3].id, isLive: false, viewsCount: 180 },
      { userId: createdUsers[4].id, isLive: false, viewsCount: 90 },
      { userId: createdUsers[6].id, isLive: false, viewsCount: 450 },
    ]);

    // Create groups
    await db.insert(groups).values([
      { name: "Designers Hub", adminId: admin.id, membersCount: 2340, isPublic: true, description: "Comunidade de designers" },
      { name: "Tech Talk", adminId: admin.id, membersCount: 8900, isPublic: true, description: "Tecnologia e inovação" },
      { name: "Music Lovers", adminId: admin.id, membersCount: 15000, isPublic: true, description: "Para amantes da música" },
      { name: "Startup World", adminId: admin.id, membersCount: 4200, isPublic: true, description: "Empreendedorismo e startups" },
    ]);

    // SEO Settings
    const seoPages = [
      {
        page: "home",
        title: "NhovaX - Plataforma Social de Lives",
        description: "A plataforma social de lives mais inovadora. Conecte-se, transmita ao vivo e monetize o seu conteúdo.",
        keywords: "lives, streaming, social, criadores de conteúdo, NhovaX, live streaming",
        ogTitle: "NhovaX - Conecte-se e Transmita ao Vivo",
        ogDescription: "A plataforma social de lives mais inovadora de Portugal e Moçambique.",
        robots: "index, follow",
      },
      {
        page: "live",
        title: "Lives ao Vivo - NhovaX",
        description: "Assiste às melhores lives em tempo real na NhovaX.",
        keywords: "lives, ao vivo, streaming, entretenimento",
        ogTitle: "Lives ao Vivo - NhovaX",
        ogDescription: "Transmissões ao vivo de criadores incríveis.",
        robots: "index, follow",
      },
      {
        page: "explore",
        title: "Explorar Conteúdo - NhovaX",
        description: "Descobre novos criadores e conteúdos na NhovaX.",
        keywords: "explorar, descobrir, criadores, conteúdo",
        ogTitle: "Explorar - NhovaX",
        ogDescription: "Descobre novos criadores e conteúdos.",
        robots: "index, follow",
      },
      {
        page: "creators",
        title: "Tornar-me Criador - NhovaX",
        description: "Transforma a tua paixão em impacto e rendimento na NhovaX.",
        keywords: "criador de conteúdo, lives, monetização, NhovaX",
        ogTitle: "Torna-te Criador na NhovaX",
        ogDescription: "Transforma a tua paixão em impacto e rendimento.",
        robots: "index, follow",
      },
      {
        page: "login",
        title: "Iniciar Sessão - NhovaX",
        description: "Entra na tua conta NhovaX.",
        keywords: "login, iniciar sessão, NhovaX",
        robots: "noindex, nofollow",
      },
      {
        page: "register",
        title: "Criar Conta - NhovaX",
        description: "Cria a tua conta NhovaX gratuita.",
        keywords: "registo, criar conta, NhovaX",
        robots: "noindex, nofollow",
      },
    ];

    for (const seo of seoPages) {
      await db.insert(seoSettings).values(seo);
    }

    return NextResponse.json({
      success: true,
      message: "Database seeded successfully",
      credentials: {
        admin: { email: "admin@nhovax.com", password: "Admin@NhovaX2024" },
        adminSEO: { email: "admin.seo@nhovax.com", password: "AdminSEO@2024" },
        demo: { email: "demo@nhovax.com", password: "Demo@NhovaX2024" },
      },
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
