import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const creators = pgTable("creators", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  handle: text("handle").notNull(),
  avatar: text("avatar").notNull(),
  type: text("type").notNull(), // Creator, Builder, Influencer
  category: text("category").notNull(), // Zora, Base, Farcaster, Clanker, Pumpfun
  chain: text("chain").notNull(), // Ethereum, Solana, BSC, Bitcoin, Tron, Base, Polygon, Avalanche, Arbitrum, Optimism
  followers: integer("followers").notNull().default(0),
  weeklyGrowth: real("weekly_growth").notNull().default(0),
  engagement: integer("engagement").notNull().default(0),
  funding: real("funding").notNull().default(0),
  projectsLaunched: integer("projects_launched").notNull().default(0),
  tokensCreated: integer("tokens_created").notNull().default(0),
  
  // Zora specific metrics
  nftMints: integer("nft_mints"),
  nftVolume: real("nft_volume"),
  floorPrice: real("floor_price"),
  
  // Base specific metrics
  contractsDeployed: integer("contracts_deployed"),
  gasEfficiency: real("gas_efficiency"),
  tvl: real("tvl"),
  
  // Farcaster specific metrics
  casts: integer("casts"),
  likes: integer("likes"),
  recasts: integer("recasts"),
  engagementRate: real("engagement_rate"),
  
  // Clanker specific metrics
  tokenLaunches: integer("token_launches"),
  tokenVolume: real("token_volume"),
  athPrice: real("ath_price"),
  holders: integer("holders"),
  
  // Pumpfun specific metrics
  memeCoins: integer("meme_coins"),
  tradingVolume: real("trading_volume"),
  currentHolders: integer("current_holders"),
  
  createdAt: timestamp("created_at").defaultNow(),
});

export const globalMetrics = pgTable("global_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  label: text("label").notNull(),
  value: text("value").notNull(),
  change24h: real("change_24h").notNull(),
  category: text("category").notNull(), // tvl, stablecoins, dex_volume, etc.
});

export const insertCreatorSchema = createInsertSchema(creators).omit({
  id: true,
  createdAt: true,
});

export const insertGlobalMetricSchema = createInsertSchema(globalMetrics).omit({
  id: true,
});

export type InsertCreator = z.infer<typeof insertCreatorSchema>;
export type Creator = typeof creators.$inferSelect;

export type InsertGlobalMetric = z.infer<typeof insertGlobalMetricSchema>;
export type GlobalMetric = typeof globalMetrics.$inferSelect;

// Frontend filter types
export const creatorTypeEnum = z.enum(["Creator", "Builder", "Influencer", "All"]);
export const categoryEnum = z.enum(["Zora", "Base", "Farcaster", "Clanker", "Pumpfun", "All"]);
export const timePeriodEnum = z.enum(["24h", "7d", "30d", "90d", "1y", "All"]);

export type CreatorType = z.infer<typeof creatorTypeEnum>;
export type Category = z.infer<typeof categoryEnum>;
export type TimePeriod = z.infer<typeof timePeriodEnum>;
