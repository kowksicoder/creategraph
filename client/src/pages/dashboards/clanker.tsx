
import { ProtocolRankingsTable } from "@/components/protocol-rankings-table";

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

export default function ClankerDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <img src="https://www.clanker.world/favicon.ico" alt="Clanker" className="h-10 w-10 rounded-lg" />
          <h1 className="text-3xl font-bold">Clanker Ecosystem</h1>
        </div>
        <p className="text-muted-foreground">
          Token launches and creators on Clanker
        </p>
      </div>

      <ProtocolRankingsTable protocols={clankerProtocols} />
    </div>
  );
}
