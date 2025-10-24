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
import { useToast } from "@/hooks/use-toast";
import type { Creator, Chain, Category } from "@db/schema";

export default function Home() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"All" | "Creator" | "Protocol">("All");
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">("All");
  const [selectedChain, setSelectedChain] = useState<Chain | "All">("All");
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

  const zoraProtocols = [
    {
      rank: 1,
      name: "Zora Network",
      logo: "https://avatars.githubusercontent.com/u/77480173",
      chains: 1,
      category: "NFT Marketplace",
      tvl: "$12.5m",
      change1d: "+2.5%",
      change7d: "+8.2%",
      change1m: "+15.3%",
      mcapTvl: "0.85",
      fees24h: "$45k",
      revenue: "$1.2m",
    },
  ];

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
        onTypeChange={setSelectedType}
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