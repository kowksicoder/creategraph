
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChevronRight } from "lucide-react";

interface Protocol {
  rank: number;
  name: string;
  logo: string;
  chains: number;
  category: string;
  tvl: string;
  change1d: string;
  change7d: string;
  change1m: string;
  mcapTvl: string;
  fees24h: string;
  revenue: string;
}

interface ProtocolRankingsTableProps {
  protocols?: Protocol[];
  isLoading?: boolean;
}

export function ProtocolRankingsTable({ protocols = [], isLoading = false }: ProtocolRankingsTableProps) {
  const getChangeColor = (value: string) => {
    if (value.startsWith('+')) return 'text-green-500';
    if (value.startsWith('-')) return 'text-red-500';
    return 'text-gray-400';
  };

  if (isLoading) {
    return (
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="border-b">
              <TableHead className="w-12"></TableHead>
              <TableHead className="w-12">#</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">TVL</TableHead>
              <TableHead className="text-right">1d Change</TableHead>
              <TableHead className="text-right">7d Change</TableHead>
              <TableHead className="text-right">1m Change</TableHead>
              <TableHead className="text-right">Mcap/TVL</TableHead>
              <TableHead className="text-right">Fees 24h</TableHead>
              <TableHead className="text-right">Revenue</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[1, 2, 3, 4, 5].map((i) => (
              <TableRow key={i}>
                <TableCell><div className="h-4 w-4 bg-muted animate-pulse rounded"></div></TableCell>
                <TableCell><div className="h-4 w-8 bg-muted animate-pulse rounded"></div></TableCell>
                <TableCell><div className="h-6 w-32 bg-muted animate-pulse rounded"></div></TableCell>
                <TableCell><div className="h-4 w-20 bg-muted animate-pulse rounded"></div></TableCell>
                <TableCell><div className="h-4 w-16 bg-muted animate-pulse rounded ml-auto"></div></TableCell>
                <TableCell><div className="h-4 w-12 bg-muted animate-pulse rounded ml-auto"></div></TableCell>
                <TableCell><div className="h-4 w-12 bg-muted animate-pulse rounded ml-auto"></div></TableCell>
                <TableCell><div className="h-4 w-12 bg-muted animate-pulse rounded ml-auto"></div></TableCell>
                <TableCell><div className="h-4 w-12 bg-muted animate-pulse rounded ml-auto"></div></TableCell>
                <TableCell><div className="h-4 w-12 bg-muted animate-pulse rounded ml-auto"></div></TableCell>
                <TableCell><div className="h-4 w-12 bg-muted animate-pulse rounded ml-auto"></div></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="border-b">
            <TableHead className="w-12"></TableHead>
            <TableHead className="w-12">#</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead className="text-right">TVL</TableHead>
            <TableHead className="text-right">1d Change</TableHead>
            <TableHead className="text-right">7d Change</TableHead>
            <TableHead className="text-right">1m Change</TableHead>
            <TableHead className="text-right">Mcap/TVL</TableHead>
            <TableHead className="text-right">Fees 24h</TableHead>
            <TableHead className="text-right">Revenue</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {protocols.map((protocol) => (
            <TableRow key={protocol.rank} className="hover:bg-muted/50 cursor-pointer">
              <TableCell>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </TableCell>
              <TableCell className="font-medium">{protocol.rank}</TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <img src={protocol.logo} alt={protocol.name} className="h-6 w-6 rounded-full" />
                  <div>
                    <div className="font-medium">{protocol.name}</div>
                    <div className="text-xs text-muted-foreground">{protocol.chains} chains</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <span className="text-blue-500">{protocol.category}</span>
              </TableCell>
              <TableCell className="text-right font-medium">{protocol.tvl}</TableCell>
              <TableCell className={`text-right ${getChangeColor(protocol.change1d)}`}>
                {protocol.change1d}
              </TableCell>
              <TableCell className={`text-right ${getChangeColor(protocol.change7d)}`}>
                {protocol.change7d}
              </TableCell>
              <TableCell className={`text-right ${getChangeColor(protocol.change1m)}`}>
                {protocol.change1m}
              </TableCell>
              <TableCell className="text-right">{protocol.mcapTvl}</TableCell>
              <TableCell className="text-right">{protocol.fees24h}</TableCell>
              <TableCell className="text-right">{protocol.revenue}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
