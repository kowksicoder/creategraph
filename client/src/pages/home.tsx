import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GlobalMetricsCards } from "@/components/global-metrics-cards";
import { SearchAndFilters } from "@/components/search-and-filters";
import { CreatorRankingsTable } from "@/components/creator-rankings-table";
import { CreatorEcosystemCards } from "@/components/creator-ecosystem-cards";
import { ChainFilters } from "@/components/chain-filters";
import { TVLChart } from "@/components/tvl-chart";
import type { Creator, CreatorType, Category } from "@shared/schema";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<CreatorType>("All");
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [selectedChain, setSelectedChain] = useState("All");
  const [activeTab, setActiveTab] = useState("overview");

  const { data: creators, isLoading } = useQuery<Creator[]>({
    queryKey: ["/api/creators"],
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Creator Economy Analytics</h1>
        <p className="text-muted-foreground">
          Track and analyze Web3 creators across multiple ecosystems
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
            <CreatorRankingsTable creators={filteredCreators} isLoading={isLoading} />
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
            isLoading={isLoading} 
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
            isLoading={isLoading} 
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
            isLoading={isLoading} 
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
            isLoading={isLoading} 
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
            isLoading={isLoading} 
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
