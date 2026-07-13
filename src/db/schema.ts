import {
  pgTable,
  serial,
  text,
  varchar,
  boolean,
  timestamp,
  integer,
  decimal,
  pgEnum,
} from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", ["admin", "creator", "user", "demo"]);
export const userStatusEnum = pgEnum("user_status", ["active", "inactive", "banned", "pending"]);
export const postTypeEnum = pgEnum("post_type", ["text", "photo", "video", "live", "reel"]);
export const liveStatusEnum = pgEnum("live_status", ["live", "offline", "scheduled"]);
export const transactionTypeEnum = pgEnum("transaction_type", ["support", "subscription", "gift"]);
export const paymentStatusEnum = pgEnum("payment_status", ["pending", "completed", "failed"]);
export const paymentProviderEnum = pgEnum("payment_provider", ["mpesa", "emola", "mKesh", "bank"]);
export const creatorTypeEnum = pgEnum("creator_type", ["live_creator", "content_creator", "brand"]);
export const creatorLevelEnum = pgEnum("creator_level", ["bronze", "silver", "gold", "diamond"]);

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  username: varchar("username", { length: 100 }).notNull().unique(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  password: text("password").notNull(),
  avatar: text("avatar"),
  coverUrl: text("cover_url"),
  bio: text("bio"),
  location: varchar("location", { length: 255 }),
  website: text("website"),
  role: userRoleEnum("role").default("user").notNull(),
  status: userStatusEnum("status").default("active").notNull(),
  isVerified: boolean("is_verified").default(false),
  isCreator: boolean("is_creator").default(false),
  creatorType: creatorTypeEnum("creator_type"),
  creatorLevel: creatorLevelEnum("creator_level"),
  followersCount: integer("followers_count").default(0),
  followingCount: integer("following_count").default(0),
  totalEarnings: decimal("total_earnings", { precision: 12, scale: 2 }).default("0"),
  birthDate: varchar("birth_date", { length: 20 }),
  twoFactorEnabled: boolean("two_factor_enabled").default(false),
  cookieConsent: boolean("cookie_consent").default(false),
  canManageSEO: boolean("can_manage_seo").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  content: text("content"),
  mediaUrl: text("media_url"),
  type: postTypeEnum("type").default("text").notNull(),
  likesCount: integer("likes_count").default(0),
  commentsCount: integer("comments_count").default(0),
  sharesCount: integer("shares_count").default(0),
  votesCount: integer("votes_count").default(0),
  donationsTotal: decimal("donations_total", { precision: 12, scale: 2 }).default("0"),
  featured: boolean("featured").default(false),
  monthlyPrize: decimal("monthly_prize", { precision: 12, scale: 2 }).default("0"),
  isInsano: boolean("is_insano").default(false),
  isPublic: boolean("is_public").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const stories = pgTable("stories", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  mediaUrl: text("media_url"),
  isLive: boolean("is_live").default(false),
  expiresAt: timestamp("expires_at"),
  viewsCount: integer("views_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const livestreams = pgTable("livestreams", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  thumbnailUrl: text("thumbnail_url"),
  category: varchar("category", { length: 100 }),
  language: varchar("language", { length: 50 }),
  status: liveStatusEnum("status").default("offline"),
  viewersCount: integer("viewers_count").default(0),
  peakViewers: integer("peak_viewers").default(0),
  likesCount: integer("likes_count").default(0),
  duration: integer("duration").default(0),
  startedAt: timestamp("started_at"),
  endedAt: timestamp("ended_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  senderId: integer("sender_id").references(() => users.id).notNull(),
  receiverId: integer("receiver_id").references(() => users.id).notNull(),
  content: text("content").notNull(),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const follows = pgTable("follows", {
  id: serial("id").primaryKey(),
  followerId: integer("follower_id").references(() => users.id).notNull(),
  followingId: integer("following_id").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  senderId: integer("sender_id").references(() => users.id).notNull(),
  receiverId: integer("receiver_id").references(() => users.id).notNull(),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  type: transactionTypeEnum("type").notNull(),
  message: text("message"),
  giftName: varchar("gift_name", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  content: text("content").notNull(),
  isRead: boolean("is_read").default(false),
  relatedUserId: integer("related_user_id"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const seoSettings = pgTable("seo_settings", {
  id: serial("id").primaryKey(),
  page: varchar("page", { length: 100 }).notNull().unique(),
  title: text("title").notNull(),
  description: text("description"),
  keywords: text("keywords"),
  ogTitle: text("og_title"),
  ogDescription: text("og_description"),
  ogImage: text("og_image"),
  canonicalUrl: text("canonical_url"),
  robots: varchar("robots", { length: 100 }).default("index, follow"),
  structuredData: text("structured_data"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const groups = pgTable("groups", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  coverUrl: text("cover_url"),
  adminId: integer("admin_id").references(() => users.id).notNull(),
  membersCount: integer("members_count").default(0),
  isPublic: boolean("is_public").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const subscriptions = pgTable("subscriptions", {
  id: serial("id").primaryKey(),
  subscriberId: integer("subscriber_id").references(() => users.id).notNull(),
  creatorId: integer("creator_id").references(() => users.id).notNull(),
  plan: varchar("plan", { length: 50 }).notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  isActive: boolean("is_active").default(true),
  startedAt: timestamp("started_at").defaultNow(),
  expiresAt: timestamp("expires_at"),
});

export const adminAuditLogs = pgTable("admin_audit_logs", {
  id: serial("id").primaryKey(),
  adminId: integer("admin_id").references(() => users.id).notNull(),
  targetUserId: integer("target_user_id"),
  action: varchar("action", { length: 100 }).notNull(),
  details: text("details"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const marketplaceItems = pgTable("marketplace_items", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 10 }).default("USD"),
  metadata: text("metadata"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const paidFeatures = pgTable("paid_features", {
  id: serial("id").primaryKey(),
  key: varchar("key", { length: 100 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 10 }).default("USD"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const userFeatureAccess = pgTable("user_feature_access", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  featureId: integer("feature_id").references(() => paidFeatures.id).notNull(),
  active: boolean("active").default(true),
  startedAt: timestamp("started_at").defaultNow(),
  expiresAt: timestamp("expires_at"),
});

export const paymentRecords = pgTable("payment_records", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  itemId: integer("item_id").references(() => marketplaceItems.id),
  featureId: integer("feature_id").references(() => paidFeatures.id),
  provider: paymentProviderEnum("provider").notNull(),
  status: paymentStatusEnum("status").default("pending").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 10 }).default("USD"),
  reference: varchar("reference", { length: 100 }).notNull().unique(),
  metadata: text("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const postLikes = pgTable("post_likes", {
  id: serial("id").primaryKey(),
  postId: integer("post_id").references(() => posts.id).notNull(),
  userId: integer("user_id").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const postReactions = pgTable("post_reactions", {
  id: serial("id").primaryKey(),
  postId: integer("post_id").references(() => posts.id).notNull(),
  userId: integer("user_id").references(() => users.id),
  reaction: varchar("reaction", { length: 50 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const comments = pgTable("comments", {
  id: serial("id").primaryKey(),
  postId: integer("post_id").references(() => posts.id).notNull(),
  userId: integer("user_id").references(() => users.id).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});
