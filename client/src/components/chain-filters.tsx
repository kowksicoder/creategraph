import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Globe, Coins, Hexagon, Bitcoin, Database, Circle, Pentagon, Triangle, Layers, Zap } from "lucide-react";

const chains = [
  { name: "All", Icon: Globe },
  { name: "Ethereum", Icon: Hexagon },
  { name: "Solana", Icon: Coins },
  { name: "BSC", Icon: Circle },
  { name: "Bitcoin", Icon: Bitcoin },
  { name: "Tron", Icon: Database },
  { name: "Base", Icon: Circle },
  { name: "Polygon", Icon: Pentagon },
  { name: "Avalanche", Icon: Triangle },
  { name: "Arbitrum", Icon: Layers },
  { name: "Optimism", Icon: Zap },
];

interface ChainFiltersProps {
  selectedChain: string;
  onChainChange: (chain: string) => void;
}

export function ChainFilters({ selectedChain, onChainChange }: ChainFiltersProps) {
  return (
    <ScrollArea className="w-full whitespace-nowrap">
      <div className="flex gap-2 pb-4">
        {chains.map((chain) => {
          const Icon = chain.Icon;
          return (
            <Badge
              key={chain.name}
              variant={selectedChain === chain.name ? "default" : "secondary"}
              className="cursor-pointer hover-elevate active-elevate-2 shrink-0"
              onClick={() => onChainChange(chain.name)}
              data-testid={`filter-chain-${chain.name.toLowerCase()}`}
            >
              <Icon className="mr-1.5 h-3.5 w-3.5" />
              {chain.name}
            </Badge>
          );
        })}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
