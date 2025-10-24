import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { Creator } from "@shared/schema";

interface CreatorEcosystemCardsProps {
  creators: Creator[];
  isLoading: boolean;
}

export function CreatorEcosystemCards({ creators, isLoading }: CreatorEcosystemCardsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
            <div className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
            </div>
          </Card>
        ))}
      </div>
    );
  }

  if (creators.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No creators found in this category.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {creators.map((creator) => (
        <CreatorCard key={creator.id} creator={creator} />
      ))}
    </div>
  );
}

function CreatorCard({ creator }: { creator: Creator }) {
  const renderMetrics = () => {
    switch (creator.category) {
      case "Zora":
        return (
          <div className="grid grid-cols-2 gap-3 text-sm">
            <MetricItem label="NFT Mints" value={creator.nftMints?.toLocaleString() ?? "—"} />
            <MetricItem label="Volume" value={`$${(creator.nftVolume ?? 0).toLocaleString()}`} />
            <MetricItem label="Floor Price" value={`${creator.floorPrice ?? 0} ETH`} />
            <MetricItem label="24h Change" value={`+${Math.random() * 10 | 0}%`} isPositive />
          </div>
        );
      case "Base":
        return (
          <div className="grid grid-cols-2 gap-3 text-sm">
            <MetricItem label="Contracts" value={creator.contractsDeployed?.toLocaleString() ?? "—"} />
            <MetricItem label="Gas Efficiency" value={`${creator.gasEfficiency ?? 0}%`} />
            <MetricItem label="TVL" value={`$${(creator.tvl ?? 0).toLocaleString()}`} />
            <MetricItem label="Growth" value={`+${creator.weeklyGrowth.toFixed(1)}%`} isPositive={creator.weeklyGrowth >= 0} />
          </div>
        );
      case "Farcaster":
        return (
          <div className="grid grid-cols-2 gap-3 text-sm">
            <MetricItem label="Casts" value={creator.casts?.toLocaleString() ?? "—"} />
            <MetricItem label="Likes" value={creator.likes?.toLocaleString() ?? "—"} />
            <MetricItem label="Recasts" value={creator.recasts?.toLocaleString() ?? "—"} />
            <MetricItem label="Engagement" value={`${creator.engagementRate ?? 0}%`} />
          </div>
        );
      case "Clanker":
        return (
          <div className="grid grid-cols-2 gap-3 text-sm">
            <MetricItem label="Tokens" value={creator.tokenLaunches?.toLocaleString() ?? "—"} />
            <MetricItem label="Volume" value={`$${(creator.tokenVolume ?? 0).toLocaleString()}`} />
            <MetricItem label="ATH Price" value={`$${creator.athPrice ?? 0}`} />
            <MetricItem label="Holders" value={creator.holders?.toLocaleString() ?? "—"} />
          </div>
        );
      case "Pumpfun":
        return (
          <div className="grid grid-cols-2 gap-3 text-sm">
            <MetricItem label="Meme Coins" value={creator.memeCoins?.toLocaleString() ?? "—"} />
            <MetricItem label="Trading Vol" value={`$${(creator.tradingVolume ?? 0).toLocaleString()}`} />
            <MetricItem label="ATH" value={`$${creator.athPrice ?? 0}`} />
            <MetricItem label="Holders" value={creator.currentHolders?.toLocaleString() ?? "—"} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Card className="p-6 hover-elevate transition-all" data-testid={`card-creator-${creator.id}`}>
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Avatar className="h-12 w-12">
              <AvatarImage src={creator.avatar} alt={creator.name} />
              <AvatarFallback>{creator.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate" data-testid={`text-creator-name-${creator.id}`}>
                {creator.name}
              </p>
              <p className="text-sm text-muted-foreground truncate">@{creator.handle}</p>
            </div>
          </div>
          <Badge variant="secondary" className="text-xs shrink-0">
            {creator.category}
          </Badge>
        </div>

        {renderMetrics()}

        <div className="flex gap-2 pt-2">
          <Button size="sm" variant="outline" className="flex-1" data-testid={`button-view-profile-${creator.id}`}>
            View Profile
          </Button>
          <Button size="sm" variant="ghost" data-testid={`button-external-${creator.id}`}>
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}

function MetricItem({ 
  label, 
  value, 
  isPositive 
}: { 
  label: string; 
  value: string; 
  isPositive?: boolean;
}) {
  return (
    <div>
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className={`font-semibold font-mono ${isPositive !== undefined ? (isPositive ? 'text-green-500' : 'text-red-500') : ''}`}>
        {value}
      </p>
    </div>
  );
}
