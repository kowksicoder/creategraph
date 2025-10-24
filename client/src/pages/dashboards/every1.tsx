
import { ProtocolRankingsTable } from "@/components/protocol-rankings-table";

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
      
      <ProtocolRankingsTable platformName="Every1.fun" />
    </div>
  );
}
