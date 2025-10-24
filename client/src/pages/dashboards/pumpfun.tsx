
import { ProtocolRankingsTable } from "@/components/protocol-rankings-table";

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

export default function PumpfunDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <img src="https://pump.fun/_next/static/media/icon.0b0bcb62.png" alt="Pumpfun" className="h-10 w-10 rounded-lg" />
          <h1 className="text-3xl font-bold">Pump.fun Ecosystem</h1>
        </div>
        <p className="text-muted-foreground">
          Meme coin launches and trending tokens
        </p>
      </div>

      <ProtocolRankingsTable protocols={pumpfunProtocols} />
    </div>
  );
}
