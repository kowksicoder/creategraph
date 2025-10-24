
import { ProtocolRankingsTable } from "@/components/protocol-rankings-table";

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
  {
    rank: 2,
    name: "Zora Protocol",
    logo: "https://avatars.githubusercontent.com/u/77480173",
    chains: 5,
    category: "Creator Tools",
    tvl: "$8.2m",
    change1d: "+1.8%",
    change7d: "+5.4%",
    change1m: "+12.1%",
    mcapTvl: "0.92",
    fees24h: "$32k",
    revenue: "$890k",
  },
];

export default function ZoraDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <img src="https://avatars.githubusercontent.com/u/77480173" alt="Zora" className="h-10 w-10 rounded-lg" />
          <h1 className="text-3xl font-bold">Zora Ecosystem</h1>
        </div>
        <p className="text-muted-foreground">
          NFT creators and protocols on the Zora network
        </p>
      </div>

      <ProtocolRankingsTable protocols={zoraProtocols} />
    </div>
  );
}
