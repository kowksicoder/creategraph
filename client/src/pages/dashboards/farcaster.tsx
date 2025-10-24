
import { ProtocolRankingsTable } from "@/components/protocol-rankings-table";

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

export default function FarcasterDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <img src="https://avatars.githubusercontent.com/u/85949717" alt="Farcaster" className="h-10 w-10 rounded-lg" />
          <h1 className="text-3xl font-bold">Farcaster Ecosystem</h1>
        </div>
        <p className="text-muted-foreground">
          Decentralized social media creators and apps
        </p>
      </div>

      <ProtocolRankingsTable protocols={farcasterProtocols} />
    </div>
  );
}
