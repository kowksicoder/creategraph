import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChevronRight } from "lucide-react";
import type { ZoraCoin } from "@/lib/zora-api";

interface Props {
  coins: ZoraCoin[];
  isLoading?: boolean;
}

export function ZoraCoinsTable({ coins = [], isLoading = false }: Props) {
  if (isLoading) {
    return <div className="rounded-lg border bg-card p-4">Loading Zora coins…</div>;
  }

  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="border-b">
            <TableHead className="w-12"></TableHead>
            <TableHead className="w-12">#</TableHead>
            <TableHead>Name</TableHead>
            <TableHead className="text-right">Market Cap</TableHead>
            <TableHead className="text-right">24h Vol</TableHead>
            <TableHead className="text-right">Unique Holders</TableHead>
            <TableHead className="text-right">Created</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {coins.map((coin, idx) => (
            <TableRow key={coin.id || idx} className="hover:bg-muted/50 cursor-pointer">
              <TableCell>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </TableCell>
              <TableCell className="font-medium">{idx + 1}</TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <img src={coin.mediaContent?.previewImage?.medium || "/zora.png"} alt={coin.name} className="h-6 w-6 rounded-full" />
                  <div>
                    <div className="font-medium">{coin.name}</div>
                    <div className="text-xs text-muted-foreground">{coin.symbol || coin.address}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-right font-medium">{coin.marketCap ? `$${(parseFloat(coin.marketCap) / 1e6).toFixed(2)}m` : "N/A"}</TableCell>
              <TableCell className="text-right">{coin.volume24h ? `$${(parseFloat(coin.volume24h) / 1000).toFixed(0)}k` : "N/A"}</TableCell>
              <TableCell className="text-right">{coin.uniqueHolders ?? "N/A"}</TableCell>
              <TableCell className="text-right">{coin.createdAt ? new Date(coin.createdAt).toLocaleDateString() : "-"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default ZoraCoinsTable;
