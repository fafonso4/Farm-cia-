import { db } from "@/db";
import { users, posts, stories, livestreams, seoSettings, follows, messages } from "@/db/schema";
import { hash } from "bcryptjs";

export async function seedDatabase() {
  try {
    // Clear existing data
    await db.delete(messages);
    await db.delete(follows);
    await db.delete(livestreams);
    await db.delete(posts);
    await db.delete(stories);
    await db.delete(users);
    await db.delete(seoSettings);

    // Create users
    const adminSEOPassword = await hash("admin123456", 10);
    const demoPassword = await hash("demo123456", 10);
    const creatorPassword = await hash("creator123456", 10);

    const adminSEO = await db
      .insert(users)
      .values({
        name: "Admin SEO",
        username: "admin_seo",
        email: "admin@nhovax.com",
        password: adminSEOPassword,
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=admin",
        bio: "Gestor de SEO da plataforma NhovaX",
        role: "admin",
        status: "active",
        isVerified: true,
        canManageSEO: true,
      })
      .returning();

    const demoUser = await db
      .insert(users)
      .values({
        name: "Demo User",
        username: "demo",
        email: "demo@nhovax.com",
        password: demoPassword,
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=demo",
        bio: "Conta de demonstração 🎉",
        role: "user",
        status: "active",
        isVerified: false,
      })
      .returning();

    // Create creators
    const creators = [
      {
        name: "Bruno Martins",
        username: "brunomartins",
        email: "bruno@nhovax.com",
        password: creatorPassword,
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=bruno",
        bio: "Criador de conteúdo | Streaming de games 🎮",
        role: "creator",
        isCreator: true,
        creatorType: "live_creator",
        creatorLevel: "gold",
        followersCount: 5420,
        isVerified: true,
      },
      {
        name: "Ana Clara",
        username: "anaclara",
        email: "ana@nhovax.com",
        password: creatorPassword,
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=ana",
        bio: "Live Streamer | Fitness & Lifestyle 💪",
        role: "creator",
        isCreator: true,
        creatorType: "live_creator",
        creatorLevel: "gold",
        followersCount: 8930,
        isVerified: true,
      },
      {
        name: "Mariana Costa",
        username: "marianacosta",
        email: "mariana@nhovax.com",
        password: creatorPassword,
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=mariana",
        bio: "Conteúdo de Beleza & Maquiagem 💄",
        role: "creator",
        isCreator: true,
        creatorType: "content_creator",
        creatorLevel: "silver",
        followersCount: 3210,
        isVerified: true,
      },
      {
        name: "João Silva",
        username: "joaosilva",
        email: "joao@nhovax.com",
        password: creatorPassword,
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=joao",
        bio: "Tech Content & Programming 💻",
        role: "creator",
        isCreator: true,
        creatorType: "content_creator",
        creatorLevel: "silver",
        followersCount: 2890,
        isVerified: true,
      },
      {
        name: "Patricia Alves",
        username: "patriciaalves",
        email: "patricia@nhovax.com",
        password: creatorPassword,
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=patricia",
        bio: "Yoga & Meditação 🧘‍♀️",
        role: "creator",
        isCreator: true,
        creatorType: "content_creator",
        creatorLevel: "bronze",
        followersCount: 1540,
        isVerified: false,
      },
      {
        name: "Lucas Lima",
        username: "lucaslima",
        email: "lucas@nhovax.com",
        password: creatorPassword,
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=lucas",
        bio: "Viagens & Aventura 🌍",
        role: "creator",
        isCreator: true,
        creatorType: "content_creator",
        creatorLevel: "bronze",
        followersCount: 987,
        isVerified: false,
      },
    ];

    const createdCreators = await Promise.all(
      creators.map((creator) =>
        db
          .insert(users)
          .values({
            name: creator.name,
            username: creator.username,
            email: creator.email,
            avatar: creator.avatar,
            bio: creator.bio,
            role: creator.role,
            password: creatorPassword,
            isCreator: creator.isCreator,
            creatorType: creator.creatorType,
            creatorLevel: creator.creatorLevel,
            followersCount: creator.followersCount,
            isVerified: creator.isVerified,
          } as any)
          .returning()
      )
    );

    // Create sample posts
    const postContents = [
      { content: "A vida é feita de momentos... aproveite cada um! ✨", type: "text" },
      { content: "Streaming ao vivo agora! Junte-se a mim 🎮", type: "text" },
      { content: "Novo vídeo sobre técnicas de makeup 💄", type: "reel" },
      { content: "Tutorial de yoga matinal para começar o dia bem! 🧘‍♀️", type: "video" },
      { content: "Meu novo servidor de games está online! 🚀", type: "text" },
    ];

    for (let i = 0; i < postContents.length; i++) {
      await db.insert(posts).values({
        userId: createdCreators[i % createdCreators.length][0].id,
        content: postContents[i].content,
        type: postContents[i].type as any,
        likesCount: Math.floor(Math.random() * 5000),
        commentsCount: Math.floor(Math.random() * 500),
        sharesCount: Math.floor(Math.random() * 200),
        isPublic: true,
      });
    }

    // Create stories
    for (let i = 0; i < createdCreators.length; i++) {
      await db.insert(stories).values({
        userId: createdCreators[i][0].id,
        mediaUrl: `https://picsum.photos/400/600?random=${i + 100}`,
        isLive: Math.random() > 0.7,
        viewsCount: Math.floor(Math.random() * 2000),
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      });
    }

    // Create livestreams
    const liveCategories = ["Gaming", "Creative", "Music", "Sports", "Tech", "IRL"];
    for (let i = 0; i < 5; i++) {
      await db.insert(livestreams).values({
        userId: createdCreators[i][0].id,
        title: `${createdCreators[i][0].name} - Live Stream ${i + 1}`,
        description: `Junte-se à transmissão ao vivo de ${createdCreators[i][0].name}!`,
        category: liveCategories[Math.floor(Math.random() * liveCategories.length)],
        language: "pt-PT",
        status: i < 2 ? "live" : "offline",
        viewersCount: Math.floor(Math.random() * 5000),
        peakViewers: Math.floor(Math.random() * 10000),
        likesCount: Math.floor(Math.random() * 3000),
        duration: Math.floor(Math.random() * 300),
        startedAt: new Date(Date.now() - Math.random() * 3600000),
      });
    }

    // Create follows
    for (let i = 1; i < createdCreators.length; i++) {
      await db.insert(follows).values({
        followerId: createdCreators[0][0].id,
        followingId: createdCreators[i][0].id,
      });
    }

    // Create SEO settings
    const seoPages = [
      {
        page: "home",
        title: "NhovaX - Plataforma Social de Lives",
        description:
          "Junte-se ao NhovaX, a plataforma social mais inovadora para streaming ao vivo, criadores de conteúdo e comunidades.",
        keywords:
          "lives, streaming, social, criadores, conteúdo, NhovaX, plataforma social",
        ogTitle: "NhovaX - Transmita Ao Vivo e Conecte-se",
        ogDescription: "A plataforma social de lives mais inovadora. Transmita, conecte e monetize seu conteúdo.",
        ogImage: "https://picsum.photos/1200/630?random=og1",
        canonicalUrl: "https://nhovax.com",
        robots: "index, follow",
      },
      {
        page: "explore",
        title: "Explorar | NhovaX",
        description: "Descubra novo conteúdo, criadores e comunidades no NhovaX.",
        keywords: "explorar, descobrir, conteúdo, criadores, comunidades",
        ogTitle: "Explorar | NhovaX",
        ogDescription: "Descubra novo conteúdo incrível no NhovaX",
        robots: "index, follow",
      },
      {
        page: "live",
        title: "Lives Ao Vivo | NhovaX",
        description: "Assista a lives ao vivo de criadores incríveis no NhovaX.",
        keywords: "live, streaming, ao vivo, transmissão",
        ogTitle: "Lives Ao Vivo | NhovaX",
        ogDescription: "Transmissões ao vivo agora",
        robots: "index, follow",
      },
      {
        page: "become-creator",
        title: "Torne-se Criador | NhovaX",
        description: "Comece a transmitir ao vivo e ganhe dinheiro no NhovaX.",
        keywords: "criador, ganhar dinheiro, transmitir, monetizar",
        ogTitle: "Torne-se Criador | NhovaX",
        ogDescription: "Ganhe dinheiro transmitindo ao vivo",
        robots: "index, follow",
      },
    ];

    for (const page of seoPages) {
      await db.insert(seoSettings).values({
        page: page.page,
        title: page.title,
        description: page.description,
        keywords: page.keywords,
        ogTitle: page.ogTitle,
        ogDescription: page.ogDescription,
        ogImage: page.ogImage,
        canonicalUrl: page.canonicalUrl,
        robots: page.robots,
        structuredData: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "NhovaX",
          "url": "https://nhovax.com",
        }),
      });
    }

    console.log("✅ Database seeded successfully!");
    console.log("\n📝 Credenciais de Demo:");
    console.log("Admin SEO:");
    console.log("  Email: admin@nhovax.com");
    console.log("  Password: admin123456");
    console.log("\nDemo User:");
    console.log("  Email: demo@nhovax.com");
    console.log("  Password: demo123456");
    console.log("\nCreators (all use password: creator123456)");
    creators.forEach((c) => console.log(`  - ${c.email}`));
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    throw error;
  }
}
