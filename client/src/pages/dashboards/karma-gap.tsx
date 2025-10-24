
import { ProtocolRankingsTable } from "@/components/protocol-rankings-table";

const karmaProtocols = [
  {
    rank: 1,
    name: "Karma GAP",
    logo: "https://gap.karmahq.xyz/icons/karma-gap-logo.svg",
    chains: 3,
    category: "Grants",
    tvl: "$8.5m",
    change1d: "+1.2%",
    change7d: "+5.8%",
    change1m: "+18.2%",
    mcapTvl: "0.35",
    fees24h: "$15k",
    revenue: "$450k",
  },
];

export default function KarmaGapDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <img src="https://gap.karmahq.xyz/icons/karma-gap-logo.svg" alt="Karma GAP" className="h-10 w-10 rounded-lg" />
          <h1 className="text-3xl font-bold">Karma GAP</h1>
        </div>
        <p className="text-muted-foreground">
          Grant programs and public goods funding
        </p>
      </div>

      <ProtocolRankingsTable protocols={karmaProtocols} />
    </div>
  );
}
