
import { ProtocolRankingsTable } from "@/components/protocol-rankings-table";

const gitcoinProtocols = [
  {
    rank: 1,
    name: "Gitcoin Grants",
    logo: "https://www.gitcoin.co/favicon.ico",
    chains: 5,
    category: "Grants",
    tvl: "$42.5m",
    change1d: "+2.1%",
    change7d: "+9.5%",
    change1m: "+25.8%",
    mcapTvl: "0.28",
    fees24h: "$85k",
    revenue: "$2.1m",
  },
];

export default function GitcoinDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <img src="https://www.gitcoin.co/favicon.ico" alt="Gitcoin" className="h-10 w-10 rounded-lg" />
          <h1 className="text-3xl font-bold">Gitcoin Grants</h1>
        </div>
        <p className="text-muted-foreground">
          Public goods funding and grant programs
        </p>
      </div>

      <ProtocolRankingsTable protocols={gitcoinProtocols} />
    </div>
  );
}
