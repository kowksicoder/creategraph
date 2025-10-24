
import { ProtocolRankingsTable } from "@/components/protocol-rankings-table";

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

export default function BaseDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <img src="https://avatars.githubusercontent.com/u/108554348" alt="Base" className="h-10 w-10 rounded-lg" />
          <h1 className="text-3xl font-bold">Base Ecosystem</h1>
        </div>
        <p className="text-muted-foreground">
          Top protocols and builders on Base L2
        </p>
      </div>

      <ProtocolRankingsTable protocols={baseProtocols} />
    </div>
  );
}
