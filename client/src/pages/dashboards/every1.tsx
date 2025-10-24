
import { ProtocolRankingsTable } from "@/components/protocol-rankings-table";

const every1Protocols = [
  {
    rank: 1,
    name: "Every1.fun",
    logo: "/e1-logo.png",
    chains: 1,
    category: "Creator Economy",
    tvl: "$32.5m",
    change1d: "+4.2%",
    change7d: "+18.5%",
    change1m: "+45.8%",
    mcapTvl: "1.8",
    fees24h: "$285k",
    revenue: "$5.2m",
  },
];

export default function Every1Dashboard() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <img src="/e1-logo.png" alt="Every1.fun" className="h-12 w-12 rounded-lg" />
        <div>
          <h1 className="text-3xl font-bold">Every1.fun</h1>
          <p className="text-muted-foreground">Creator economy platform metrics and analytics</p>
        </div>
      </div>
      
      <ProtocolRankingsTable protocols={every1Protocols} />
    </div>
  );
}
