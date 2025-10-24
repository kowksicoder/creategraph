import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChainFilters } from "@/components/chain-filters";
import { GlobalMetricsCards } from "@/components/global-metrics-cards";
import { TVLChart } from "@/components/tvl-chart";
import { SearchAndFilters } from "@/components/search-and-filters";
import { CreatorRankingsTable } from "@/components/creator-rankings-table";
import { CreatorEcosystemCards } from "@/components/creator-ecosystem-cards";
import { ProtocolRankingsTable } from "@/components/protocol-rankings-table";
import ZoraCoinsTable from "@/components/zora-coins-table";
import KarmaGrantsTable from "@/components/karma-grants-table";
import { useToast } from "@/hooks/use-toast";
import type { Creator, Category, CreatorType } from "@shared/schema";
import { useEffect } from "react";

interface HomeProps {
  onSectionChange?: (section: string | null) => void;
  activeSection?: string | null;
}

export default function Home({ onSectionChange, activeSection }: HomeProps) {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<CreatorType>("All");
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">("All");
  const [selectedChain, setSelectedChain] = useState<string | "All">("All");
  const [activeTab, setActiveTab] = useState("overview");

  const every1Protocols = [
    {
      rank: 1,
      name: "Every1.fun",
      logo: "/e1-logo.png",
      chains: 1,
      category: "Creator Economy",
      tvl: "$32.5m",
      change1d: "+4.2%",
      change7d: "+18.5%",
      change1m: "+45.8%",
      mcapTvl: "1.8",
      fees24h: "$285k",
      revenue: "$5.2m",
    },
  ];

  const farcasterProtocols = [
    {
      rank: 1,
      name: "Warpcast",
      logo: "https://warpcast.com/favicon.ico",
      chains: 1,
      category: "Social",
      tvl: "$5.2m",
      change1d: "+5.8%",
      change7d: "+18.2%",
      change1m: "+42.1%",
      mcapTvl: "1.2",
      fees24h: "$125k",
      revenue: "$3.2m",
    },
  ];

  const baseProtocols = [
    {
      rank: 1,
      name: "Base Bridge",
      logo: "https://avatars.githubusercontent.com/u/108554348",
      chains: 2,
      category: "Bridge",
      tvl: "$2.1b",
      change1d: "+3.2%",
      change7d: "+12.5%",
      change1m: "+28.7%",
      mcapTvl: "0.45",
      fees24h: "$1.5m",
      revenue: "$45m",
    },
    {
      rank: 2,
      name: "Aerodrome",
      logo: "https://aerodrome.finance/favicon.ico",
      chains: 1,
      category: "DEX",
      tvl: "$890m",
      change1d: "+2.1%",
      change7d: "+8.9%",
      change1m: "+22.3%",
      mcapTvl: "0.65",
      fees24h: "$890k",
      revenue: "$12m",
    },
  ];

  const { data: zoraData, isLoading: isLoadingZora } = useQuery({
    queryKey: ["/api/zora-coins"],
    queryFn: async () => {
      const { getProfileCoins } = await import("@/lib/zora-api");
      return getProfileCoins("zora", 50);
    },
    enabled: activeSection === "zora",
  });

  const zoraProtocols = zoraData?.data?.profile?.createdCoins?.edges?.map((edge, index) => ({
    rank: index + 1,
    name: edge.node?.name || "Unknown",
    logo: edge.node?.mediaContent?.previewImage?.medium || "https://avatars.githubusercontent.com/u/77480173",
    chains: 1,
    category: "NFT Marketplace",
    tvl: edge.node?.marketCap ? `$${(parseFloat(edge.node.marketCap) / 1e6).toFixed(2)}m` : "N/A",
    change1d: edge.node?.marketCapDelta24h ? `${parseFloat(edge.node.marketCapDelta24h).toFixed(2)}%` : "0%",
    change7d: "+8.2%",
    change1m: "+15.3%",
    mcapTvl: "0.85",
    fees24h: edge.node?.volume24h ? `$${(parseFloat(edge.node.volume24h) / 1000).toFixed(0)}k` : "N/A",
    revenue: edge.node?.totalVolume ? `$${(parseFloat(edge.node.totalVolume) / 1e6).toFixed(1)}m` : "N/A",
  })) || [];

  const clankerProtocols = [
    {
      rank: 1,
      name: "Clanker",
      logo: "https://www.clanker.world/favicon.ico",
      chains: 1,
      category: "Token Launch",
      tvl: "$15.8m",
      change1d: "+12.5%",
      change7d: "+45.2%",
      change1m: "+125.7%",
      mcapTvl: "2.5",
      fees24h: "$450k",
      revenue: "$8.5m",
    },
  ];

  const { data: creators, isLoading: isLoadingCreators } = useQuery<Creator[]>({
    queryKey: ["/api/creators"],
  });

  const { data: protocols, isLoading: isLoadingProtocols } = useQuery<any[]>({
    queryKey: ["/api/protocols"],
  });

  const { data: karmaGrants, isLoading: isLoadingKarma } = useQuery({
    queryKey: ["/api/karma-grants", "octant"],
    queryFn: async () => {
      const { getKarmaGrants } = await import("@/lib/karma-api");
      return getKarmaGrants("octant", 0, 100);
    },
    enabled: activeSection === "karma-gap" || activeSection === "gitcoin",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const section = window.location.pathname.split('/').pop();
    if (section && section !== '' && section !== 'dashboards') {
      onSectionChange?.(section as any);
    }
  }, []);

  const filteredCreators = creators?.filter((creator) => {
    const matchesSearch =
      searchQuery === "" ||
      creator.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.handle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "All" || creator.type === selectedType;
    const matchesCategory = selectedCategory === "All" || creator.category === selectedCategory;
    const matchesChain = selectedChain === "All" || creator.chain === selectedChain;
    return matchesSearch && matchesType && matchesCategory && matchesChain;
  }) ?? [];

  const getCreatorsByCategory = (category: Category) => {
    return filteredCreators.filter((c) => c.category === category);
  };

  const getProtocolsByCategory = (category: Category) => {
    if (!protocols) return [];
    return protocols.filter((p) => p.category === category);
  };

  // Render section content based on activeSection
  if (activeSection === "every1") {
    return (
      <div className="space-y-8">
        <button onClick={() => onSectionChange?.(null as any)} className="text-sm text-muted-foreground hover:text-foreground mb-4">
          ← Back to Dashboard
        </button>
        <div className="flex items-center gap-4">
          <img src="/e1-logo.png" alt="Every1.fun" className="h-12 w-12 rounded-lg" />
          <div>
            <h1 className="text-3xl font-bold">Every1.fun</h1>
            <p className="text-muted-foreground">Creator economy platform metrics and analytics</p>
          </div>
        </div>
        <ProtocolRankingsTable protocols={every1Protocols} isLoading={isLoadingProtocols} />
      </div>
    );
  }

  if (activeSection === "zora") {
    return (
      <div className="space-y-8">
        <button onClick={() => onSectionChange?.("")} className="text-sm text-muted-foreground hover:text-foreground mb-4">
          ← Back to Dashboard
        </button>
        <div className="flex items-center gap-4">
          <img src="/zora.png" alt="Zora" className="h-12 w-12 rounded-lg" />
          <div>
            <h1 className="text-3xl font-bold">Zora Ecosystem</h1>
            <p className="text-muted-foreground">NFT creators and coins on the Zora network</p>
          </div>
        </div>
        {/* Use a dedicated Zora table for richer coin fields */}
        <ZoraCoinsTable coins={zoraProtocols as any} isLoading={isLoadingZora} />
      </div>
    );
  }

  if (activeSection === "base") {
    return (
      <div className="space-y-8">
        <button onClick={() => onSectionChange?.(null as any)} className="text-sm text-muted-foreground hover:text-foreground mb-4">
          ← Back to Dashboard
        </button>
        <div className="flex items-center gap-4">
          <img src="/base-logo.png" alt="Base" className="h-12 w-12 rounded-lg" />
          <div>
            <h1 className="text-3xl font-bold">Base Ecosystem</h1>
            <p className="text-muted-foreground">Top protocols and builders on Base L2</p>
          </div>
        </div>
        <ProtocolRankingsTable protocols={baseProtocols} isLoading={isLoadingProtocols} />
      </div>
    );
  }

  if (activeSection === "farcaster") {
    return (
      <div className="space-y-8">
        <button onClick={() => onSectionChange?.(null as any)} className="text-sm text-muted-foreground hover:text-foreground mb-4">
          ← Back to Dashboard
        </button>
        <div className="flex items-center gap-4">
          <img src="/farcaster.png" alt="Farcaster" className="h-12 w-12 rounded-lg" />
          <div>
            <h1 className="text-3xl font-bold">Farcaster Ecosystem</h1>
            <p className="text-muted-foreground">Decentralized social media creators and apps</p>
          </div>
        </div>
        <ProtocolRankingsTable protocols={farcasterProtocols} isLoading={isLoadingProtocols} />
      </div>
    );
  }

  if (activeSection === "clanker") {
    return (
      <div className="space-y-8">
        <button onClick={() => onSectionChange?.(null as any)} className="text-sm text-muted-foreground hover:text-foreground mb-4">
          ← Back to Dashboard
        </button>
        <div className="flex items-center gap-4">
          <img src="https://www.clanker.world/favicon.ico" alt="Clanker" className="h-12 w-12 rounded-lg" />
          <div>
            <h1 className="text-3xl font-bold">Clanker Ecosystem</h1>
            <p className="text-muted-foreground">Token launches and creators on Clanker</p>
          </div>
        </div>
        <ProtocolRankingsTable protocols={clankerProtocols} isLoading={isLoadingProtocols} />
      </div>
    );
  }

  if (activeSection === "pumpfun") {
    const pumpfunProtocols = [
      {
        rank: 1,
        name: "Pump.fun",
        logo: "https://pump.fun/_next/static/media/icon.0b0bcb62.png",
        chains: 1,
        category: "Meme Coins",
        tvl: "$125m",
        change1d: "+8.2%",
        change7d: "+32.5%",
        change1m: "+89.3%",
        mcapTvl: "3.2",
        fees24h: "$2.1m",
        revenue: "$45m",
      },
    ];
    
    return (
      <div className="space-y-8">
        <button onClick={() => onSectionChange?.(null as any)} className="text-sm text-muted-foreground hover:text-foreground mb-4">
          ← Back to Dashboard
        </button>
        <div className="flex items-center gap-4">
          <img src="https://pump.fun/_next/static/media/icon.0b0bcb62.png" alt="Pumpfun" className="h-12 w-12 rounded-lg" />
          <div>
            <h1 className="text-3xl font-bold">Pump.fun Ecosystem</h1>
            <p className="text-muted-foreground">Meme coin launches and trending tokens</p>
          </div>
        </div>
        <ProtocolRankingsTable protocols={pumpfunProtocols} isLoading={isLoadingProtocols} />
      </div>
    );
  }

  if (activeSection === "karma-gap") {
    const karmaProtocols = karmaGrants?.data?.slice(0, 20).map((grant, index) => ({
      rank: index + 1,
      name: grant.project?.details?.data?.title || grant.details?.data?.title || "Unknown Project",
      logo: grant.project?.details?.data?.imageURL || "https://gap.karmahq.xyz/icons/karma-gap-logo.svg",
      chains: 1,
      category: grant.program?.[0]?.metadata?.title || "Grants",
      tvl: grant.details?.data?.amount || "N/A",
      change1d: "N/A",
      change7d: "N/A",
      change1m: "N/A",
      mcapTvl: "N/A",
      fees24h: `${grant.milestones?.length || 0} milestones`,
      revenue: grant.milestones?.filter(m => m.status?.completed?.length).length ? 
        `${grant.milestones.filter(m => m.status?.completed?.length).length} completed` : "0 completed",
    })) || [];

    return (
      <div className="space-y-8">
        <button onClick={() => onSectionChange?.("")} className="text-sm text-muted-foreground hover:text-foreground mb-4">
          ← Back to Dashboard
        </button>
        <div className="flex items-center gap-4">
          <img src="https://gap.karmahq.xyz/icons/karma-gap-logo.svg" alt="Karma GAP" className="h-12 w-12 rounded-lg" />
          <div>
            <h1 className="text-3xl font-bold">Karma GAP</h1>
            <p className="text-muted-foreground">Grant programs and public goods funding from Octant</p>
          </div>
        </div>
        <KarmaGrantsTable grants={karmaGrants?.data || []} isLoading={isLoadingKarma} />
      </div>
    );
  }

  if (activeSection === "gitcoin") {
    return (
      <div className="space-y-8">
        <button onClick={() => onSectionChange?.(null as any)} className="text-sm text-muted-foreground hover:text-foreground mb-4">
          ← Back to Dashboard
        </button>
        <div className="flex items-center gap-4">
          <img src="/gitcoingrant.png" alt="Gitcoin" className="h-12 w-12 rounded-lg" />
          <div>
            <h1 className="text-3xl font-bold">Gitcoin Grants</h1>
            <p className="text-muted-foreground">Public goods funding and grant programs</p>
          </div>
        </div>
        <ProtocolRankingsTable protocols={[{
          rank: 1,
          name: "Gitcoin Grants",
          logo: "/gitcoingrant.png",
          chains: 5,
          category: "Grants",
          tvl: "$42.5m",
          change1d: "+2.1%",
          change7d: "+9.5%",
          change1m: "+25.8%",
          mcapTvl: "0.28",
          fees24h: "$85k",
          revenue: "$2.1m",
        }]} isLoading={isLoadingProtocols} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Creator Economy Analytics</h1>
        <p className="text-muted-foreground">
          Track and analyze Web3 creators and protocols across multiple ecosystems
        </p>
      </div>

      <ChainFilters selectedChain={selectedChain} onChainChange={setSelectedChain} />

      <GlobalMetricsCards />

      <TVLChart />

      <SearchAndFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedType={selectedType}
        onTypeChange={(t) => setSelectedType(t)}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="w-full justify-start overflow-x-auto flex-wrap h-auto gap-2 bg-transparent p-0">
          <TabsTrigger value="overview" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" data-testid="tab-overview">
            Overview
          </TabsTrigger>
          <TabsTrigger value="protocols" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" data-testid="tab-protocols">
            Protocols
          </TabsTrigger>
          <TabsTrigger value="zora" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" data-testid="tab-zora">
            Zora NFT Creators
          </TabsTrigger>
          <TabsTrigger value="base" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" data-testid="tab-base">
            Base Builders
          </TabsTrigger>
          <TabsTrigger value="farcaster" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" data-testid="tab-farcaster">
            Farcaster Casters
          </TabsTrigger>
          <TabsTrigger value="clanker" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" data-testid="tab-clanker">
            Clanker Token Creators
          </TabsTrigger>
          <TabsTrigger value="pumpfun" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" data-testid="tab-pumpfun">
            Pumpfun Meme Creators
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">Creator Rankings</h2>
            <CreatorRankingsTable creators={filteredCreators} isLoading={isLoadingCreators} />
          </div>
        </TabsContent>

        <TabsContent value="protocols" className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">Protocol Rankings</h2>
            {isLoadingProtocols ? (
              <p>Loading protocols...</p>
            ) : protocols && protocols.length > 0 ? (
              <ProtocolRankingsTable protocols={protocols} />
            ) : (
              <p>No protocols found.</p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="zora" className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold mb-2">Zora NFT Creators</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Track NFT mints, volume, and floor prices on Zora
            </p>
          </div>
          <CreatorEcosystemCards
            creators={getCreatorsByCategory("Zora")}
            isLoading={isLoadingCreators}
          />
        </TabsContent>

        <TabsContent value="base" className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold mb-2">Base Builders</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Monitor smart contract deployments, gas efficiency, and TVL
            </p>
          </div>
          <CreatorEcosystemCards
            creators={getCreatorsByCategory("Base")}
            isLoading={isLoadingCreators}
          />
        </TabsContent>

        <TabsContent value="farcaster" className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold mb-2">Farcaster Casters</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Analyze social engagement across casts, likes, and recasts
            </p>
          </div>
          <CreatorEcosystemCards
            creators={getCreatorsByCategory("Farcaster")}
            isLoading={isLoadingCreators}
          />
        </TabsContent>

        <TabsContent value="clanker" className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold mb-2">Clanker Token Creators</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Track token launches and market performance
            </p>
          </div>
          <CreatorEcosystemCards
            creators={getCreatorsByCategory("Clanker")}
            isLoading={isLoadingCreators}
          />
        </TabsContent>

        <TabsContent value="pumpfun" className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold mb-2">Pumpfun Meme Creators</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Monitor meme coin trading and ATH prices
            </p>
          </div>
          <CreatorEcosystemCards
            creators={getCreatorsByCategory("Pumpfun")}
            isLoading={isLoadingCreators}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}