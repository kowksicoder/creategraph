import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChevronRight } from "lucide-react";
import type { KarmaGrant } from "@/lib/karma-api";

interface Props {
  grants: KarmaGrant[];
  isLoading?: boolean;
}

export function KarmaGrantsTable({ grants = [], isLoading = false }: Props) {
  if (isLoading) {
    return <div className="rounded-lg border bg-card p-4">Loading grants…</div>;
  }

  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="border-b">
            <TableHead className="w-12"></TableHead>
            <TableHead className="w-12">#</TableHead>
            <TableHead>Project</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead className="text-right">Milestones</TableHead>
            <TableHead className="text-right">Program</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {grants.map((g, idx) => (
            <TableRow key={g._id?.$oid || idx} className="hover:bg-muted/50 cursor-pointer">
              <TableCell>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </TableCell>
              <TableCell className="font-medium">{idx + 1}</TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <img src={g.project?.details?.data?.imageURL || "/gitcoingrant.png"} alt={g.details?.data?.title} className="h-6 w-6 rounded-full" />
                  <div>
                    <div className="font-medium">{g.project?.details?.data?.title || g.details?.data?.title}</div>
                    <div className="text-xs text-muted-foreground">{g.details?.data?.description?.slice?.(0, 80) || ""}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-right">{g.details?.data?.amount ?? "N/A"}</TableCell>
              <TableCell className="text-right">{g.milestones?.length ?? 0}</TableCell>
              <TableCell className="text-right">{g.program?.[0]?.metadata?.title ?? "-"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default KarmaGrantsTable;
