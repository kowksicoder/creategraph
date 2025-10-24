import { type Creator, type InsertCreator, type GlobalMetric, type InsertGlobalMetric } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllCreators(): Promise<Creator[]>;
  getCreatorById(id: string): Promise<Creator | undefined>;
  getCreatorsByCategory(category: string): Promise<Creator[]>;
  getCreatorsByType(type: string): Promise<Creator[]>;
  getAllGlobalMetrics(): Promise<GlobalMetric[]>;
}

export class MemStorage implements IStorage {
  private creators: Map<string, Creator>;
  private globalMetrics: Map<string, GlobalMetric>;

  constructor() {
    this.creators = new Map();
    this.globalMetrics = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed global metrics
    const metrics: InsertGlobalMetric[] = [
      {
        label: "Total TVL",
        value: "$152.829b",
        change24h: 3.64,
        category: "tvl",
      },
      {
        label: "Stablecoins Mcap",
        value: "$308.402b",
        change24h: -0.12,
        category: "stablecoins",
      },
      {
        label: "DEX Volume (24h)",
        value: "$14.914b",
        change24h: 5.82,
        category: "dex_volume",
      },
      {
        label: "Fees Paid (24h)",
        value: "$96.16m",
        change24h: -2.34,
        category: "fees",
      },
    ];

    metrics.forEach((metric) => {
      const id = randomUUID();
      this.globalMetrics.set(id, { ...metric, id });
    });

    // Seed creators - Zora NFT Creators
    const zoraCreators: InsertCreator[] = [
      {
        name: "ArtBlocks Studio",
        handle: "artblocks",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=artblocks",
        type: "Creator",
        category: "Zora",
        chain: "Ethereum",
        followers: 125000,
        weeklyGrowth: 8.5,
        engagement: 45000,
        funding: 2500000,
        projectsLaunched: 12,
        tokensCreated: 0,
        nftMints: 8500,
        nftVolume: 1250000,
        floorPrice: 0.85,
      },
      {
        name: "CryptoCanvas",
        handle: "cryptocanvas",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=cryptocanvas",
        type: "Creator",
        category: "Zora",
        chain: "Ethereum",
        followers: 98000,
        weeklyGrowth: 12.3,
        engagement: 38000,
        funding: 1800000,
        projectsLaunched: 8,
        tokensCreated: 2,
        nftMints: 6200,
        nftVolume: 950000,
        floorPrice: 0.62,
      },
      {
        name: "DigitalDreamer",
        handle: "digitaldreamer",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=digitaldreamer",
        type: "Creator",
        category: "Zora",
        chain: "Ethereum",
        followers: 87000,
        weeklyGrowth: 6.7,
        engagement: 32000,
        funding: 1200000,
        projectsLaunched: 15,
        tokensCreated: 1,
        nftMints: 5800,
        nftVolume: 820000,
        floorPrice: 0.48,
      },
      {
        name: "PixelPioneer",
        handle: "pixelpioneer",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=pixelpioneer",
        type: "Creator",
        category: "Zora",
        chain: "Ethereum",
        followers: 76000,
        weeklyGrowth: 15.2,
        engagement: 29000,
        funding: 980000,
        projectsLaunched: 10,
        tokensCreated: 3,
        nftMints: 4900,
        nftVolume: 720000,
        floorPrice: 0.55,
      },
      {
        name: "MetaArtist",
        handle: "metaartist",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=metaartist",
        type: "Influencer",
        category: "Zora",
        chain: "Ethereum",
        followers: 145000,
        weeklyGrowth: 9.8,
        engagement: 52000,
        funding: 3200000,
        projectsLaunched: 18,
        tokensCreated: 4,
        nftMints: 9800,
        nftVolume: 1650000,
        floorPrice: 1.12,
      },
    ];

    // Seed creators - Base Builders
    const baseCreators: InsertCreator[] = [
      {
        name: "BaseProtocol",
        handle: "baseprotocol",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=baseprotocol",
        type: "Builder",
        category: "Base",
        chain: "Base",
        followers: 156000,
        weeklyGrowth: 18.5,
        engagement: 62000,
        funding: 8500000,
        projectsLaunched: 25,
        tokensCreated: 8,
        contractsDeployed: 145,
        gasEfficiency: 92.5,
        tvl: 45000000,
      },
      {
        name: "ChainBridge Labs",
        handle: "chainbridge",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=chainbridge",
        type: "Builder",
        category: "Base",
        chain: "Base",
        followers: 134000,
        weeklyGrowth: 14.2,
        engagement: 54000,
        funding: 6800000,
        projectsLaunched: 19,
        tokensCreated: 5,
        contractsDeployed: 128,
        gasEfficiency: 88.3,
        tvl: 38000000,
      },
      {
        name: "SmartDev Studios",
        handle: "smartdev",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=smartdev",
        type: "Builder",
        category: "Base",
        chain: "Base",
        followers: 112000,
        weeklyGrowth: 22.1,
        engagement: 48000,
        funding: 5200000,
        projectsLaunched: 32,
        tokensCreated: 12,
        contractsDeployed: 198,
        gasEfficiency: 94.7,
        tvl: 28000000,
      },
      {
        name: "DeFi Architects",
        handle: "defiarchitects",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=defiarchitects",
        type: "Builder",
        category: "Base",
        chain: "Base",
        followers: 95000,
        weeklyGrowth: 11.3,
        engagement: 41000,
        funding: 4500000,
        projectsLaunched: 16,
        tokensCreated: 6,
        contractsDeployed: 112,
        gasEfficiency: 90.1,
        tvl: 32000000,
      },
      {
        name: "Layer2 Innovators",
        handle: "layer2innovators",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=layer2innovators",
        type: "Builder",
        category: "Base",
        chain: "Base",
        followers: 89000,
        weeklyGrowth: 16.8,
        engagement: 38000,
        funding: 7200000,
        projectsLaunched: 22,
        tokensCreated: 9,
        contractsDeployed: 156,
        gasEfficiency: 91.8,
        tvl: 52000000,
      },
    ];

    // Seed creators - Farcaster Casters
    const farcasterCreators: InsertCreator[] = [
      {
        name: "SocialChain",
        handle: "socialchain",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=socialchain",
        type: "Influencer",
        category: "Farcaster",
        chain: "Ethereum",
        followers: 245000,
        weeklyGrowth: 25.4,
        engagement: 98000,
        funding: 1200000,
        projectsLaunched: 5,
        tokensCreated: 2,
        casts: 12500,
        likes: 85000,
        recasts: 42000,
        engagementRate: 15.8,
      },
      {
        name: "Web3Storyteller",
        handle: "web3storyteller",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=web3storyteller",
        type: "Influencer",
        category: "Farcaster",
        chain: "Ethereum",
        followers: 198000,
        weeklyGrowth: 19.2,
        engagement: 76000,
        funding: 850000,
        projectsLaunched: 3,
        tokensCreated: 1,
        casts: 9800,
        likes: 68000,
        recasts: 35000,
        engagementRate: 13.2,
      },
      {
        name: "CryptoThoughts",
        handle: "cryptothoughts",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=cryptothoughts",
        type: "Influencer",
        category: "Farcaster",
        chain: "Ethereum",
        followers: 176000,
        weeklyGrowth: 21.7,
        engagement: 69000,
        funding: 650000,
        projectsLaunched: 7,
        tokensCreated: 3,
        casts: 11200,
        likes: 72000,
        recasts: 38000,
        engagementRate: 14.5,
      },
      {
        name: "BlockchainVoice",
        handle: "blockchainvoice",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=blockchainvoice",
        type: "Creator",
        category: "Farcaster",
        chain: "Ethereum",
        followers: 152000,
        weeklyGrowth: 17.3,
        engagement: 58000,
        funding: 980000,
        projectsLaunched: 9,
        tokensCreated: 4,
        casts: 8900,
        likes: 61000,
        recasts: 31000,
        engagementRate: 12.8,
      },
      {
        name: "DecentralNews",
        handle: "decentralnews",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=decentralnews",
        type: "Influencer",
        category: "Farcaster",
        chain: "Ethereum",
        followers: 289000,
        weeklyGrowth: 28.9,
        engagement: 112000,
        funding: 1500000,
        projectsLaunched: 4,
        tokensCreated: 1,
        casts: 15600,
        likes: 98000,
        recasts: 52000,
        engagementRate: 16.9,
      },
    ];

    // Seed creators - Clanker Token Creators
    const clankerCreators: InsertCreator[] = [
      {
        name: "TokenForge",
        handle: "tokenforge",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=tokenforge",
        type: "Builder",
        category: "Clanker",
        chain: "Base",
        followers: 132000,
        weeklyGrowth: 24.6,
        engagement: 54000,
        funding: 4200000,
        projectsLaunched: 28,
        tokensCreated: 28,
        tokenLaunches: 28,
        tokenVolume: 12500000,
        athPrice: 4.85,
        holders: 8900,
      },
      {
        name: "LaunchPad Pro",
        handle: "launchpadpro",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=launchpadpro",
        type: "Builder",
        category: "Clanker",
        chain: "Base",
        followers: 118000,
        weeklyGrowth: 19.8,
        engagement: 48000,
        funding: 3800000,
        projectsLaunched: 22,
        tokensCreated: 22,
        tokenLaunches: 22,
        tokenVolume: 9800000,
        athPrice: 3.42,
        holders: 7200,
      },
      {
        name: "TokenMakers",
        handle: "tokenmakers",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=tokenmakers",
        type: "Creator",
        category: "Clanker",
        chain: "Base",
        followers: 104000,
        weeklyGrowth: 22.4,
        engagement: 42000,
        funding: 2900000,
        projectsLaunched: 35,
        tokensCreated: 35,
        tokenLaunches: 35,
        tokenVolume: 15200000,
        athPrice: 6.21,
        holders: 11500,
      },
      {
        name: "CryptoLauncher",
        handle: "cryptolauncher",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=cryptolauncher",
        type: "Builder",
        category: "Clanker",
        chain: "Base",
        followers: 96000,
        weeklyGrowth: 18.2,
        engagement: 39000,
        funding: 3200000,
        projectsLaunched: 19,
        tokensCreated: 19,
        tokenLaunches: 19,
        tokenVolume: 8500000,
        athPrice: 2.98,
        holders: 6400,
      },
      {
        name: "TokenFactory",
        handle: "tokenfactory",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=tokenfactory",
        type: "Builder",
        category: "Clanker",
        chain: "Base",
        followers: 87000,
        weeklyGrowth: 26.1,
        engagement: 36000,
        funding: 5100000,
        projectsLaunched: 42,
        tokensCreated: 42,
        tokenLaunches: 42,
        tokenVolume: 18900000,
        athPrice: 7.65,
        holders: 13200,
      },
    ];

    // Seed creators - Pumpfun Meme Creators
    const pumpfunCreators: InsertCreator[] = [
      {
        name: "MemeKing",
        handle: "memeking",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=memeking",
        type: "Creator",
        category: "Pumpfun",
        chain: "Solana",
        followers: 342000,
        weeklyGrowth: 45.8,
        engagement: 156000,
        funding: 850000,
        projectsLaunched: 12,
        tokensCreated: 18,
        memeCoins: 18,
        tradingVolume: 25000000,
        athPrice: 0.0012,
        currentHolders: 45000,
      },
      {
        name: "PumpMaster",
        handle: "pumpmaster",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=pumpmaster",
        type: "Influencer",
        category: "Pumpfun",
        chain: "Solana",
        followers: 298000,
        weeklyGrowth: 52.3,
        engagement: 134000,
        funding: 620000,
        projectsLaunched: 8,
        tokensCreated: 22,
        memeCoins: 22,
        tradingVolume: 32000000,
        athPrice: 0.0018,
        currentHolders: 58000,
      },
      {
        name: "MemeLord",
        handle: "memelord",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=memelord",
        type: "Creator",
        category: "Pumpfun",
        chain: "Solana",
        followers: 276000,
        weeklyGrowth: 38.6,
        engagement: 118000,
        funding: 750000,
        projectsLaunched: 15,
        tokensCreated: 25,
        memeCoins: 25,
        tradingVolume: 28000000,
        athPrice: 0.0015,
        currentHolders: 52000,
      },
      {
        name: "CoinJester",
        handle: "coinjester",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=coinjester",
        type: "Creator",
        category: "Pumpfun",
        chain: "Solana",
        followers: 234000,
        weeklyGrowth: 41.2,
        engagement: 102000,
        funding: 540000,
        projectsLaunched: 9,
        tokensCreated: 16,
        memeCoins: 16,
        tradingVolume: 19000000,
        athPrice: 0.0009,
        currentHolders: 38000,
      },
      {
        name: "ViralCrypto",
        handle: "viralcrypto",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=viralcrypto",
        type: "Influencer",
        category: "Pumpfun",
        chain: "Solana",
        followers: 412000,
        weeklyGrowth: 67.4,
        engagement: 189000,
        funding: 1200000,
        projectsLaunched: 14,
        tokensCreated: 32,
        memeCoins: 32,
        tradingVolume: 45000000,
        athPrice: 0.0022,
        currentHolders: 72000,
      },
    ];

    // Combine all creators and seed them
    const allCreators = [
      ...zoraCreators,
      ...baseCreators,
      ...farcasterCreators,
      ...clankerCreators,
      ...pumpfunCreators,
    ];

    allCreators.forEach((creator) => {
      const id = randomUUID();
      // Provide defaults for required numeric fields to ensure the object
      // conforms to the `Creator` shape expected by the in-memory map.
      const defaults = {
        followers: 0,
        weeklyGrowth: 0,
        engagement: 0,
        funding: 0,
        projectsLaunched: 0,
        tokensCreated: 0,
      } as const;

      const normalized = {
        ...defaults,
        ...(creator as any),
        id,
        createdAt: new Date(),
      } as Creator;

      this.creators.set(id, normalized);
    });
  }

  async getAllCreators(): Promise<Creator[]> {
    return Array.from(this.creators.values());
  }

  async getCreatorById(id: string): Promise<Creator | undefined> {
    return this.creators.get(id);
  }

  async getCreatorsByCategory(category: string): Promise<Creator[]> {
    return Array.from(this.creators.values()).filter(
      (creator) => creator.category === category
    );
  }

  async getCreatorsByType(type: string): Promise<Creator[]> {
    return Array.from(this.creators.values()).filter(
      (creator) => creator.type === type
    );
  }

  async getAllGlobalMetrics(): Promise<GlobalMetric[]> {
    return Array.from(this.globalMetrics.values());
  }
}

export const storage = new MemStorage();
