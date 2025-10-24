import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ArrowUpDown, TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Creator } from "@shared/schema";

interface CreatorRankingsTableProps {
  creators: Creator[];
  isLoading: boolean;
}

type SortField = "followers" | "weeklyGrowth" | "engagement" | "funding" | "projectsLaunched" | "tokensCreated";
type SortOrder = "asc" | "desc";

export function CreatorRankingsTable({ creators, isLoading }: CreatorRankingsTableProps) {
  const [sortField, setSortField] = useState<SortField>("followers");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("desc");
    }
  };

  const sortedCreators = [...creators].sort((a, b) => {
    const aValue = a[sortField] ?? 0;
    const bValue = b[sortField] ?? 0;
    return sortOrder === "asc" ? aValue - bValue : bValue - aValue;
  });

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4 border rounded-md">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-24" />
            </div>
            <Skeleton className="h-6 w-20" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="border rounded-md overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-16">Rank</TableHead>
              <TableHead className="min-w-[200px]">Creator</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort("followers")}
                  className="hover-elevate"
                  data-testid="button-sort-followers"
                >
                  Followers
                  <ArrowUpDown className="ml-2 h-3.5 w-3.5" />
                </Button>
              </TableHead>
              <TableHead className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort("weeklyGrowth")}
                  className="hover-elevate"
                  data-testid="button-sort-growth"
                >
                  Weekly Growth
                  <ArrowUpDown className="ml-2 h-3.5 w-3.5" />
                </Button>
              </TableHead>
              <TableHead className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort("engagement")}
                  className="hover-elevate"
                  data-testid="button-sort-engagement"
                >
                  Engagement
                  <ArrowUpDown className="ml-2 h-3.5 w-3.5" />
                </Button>
              </TableHead>
              <TableHead className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort("funding")}
                  className="hover-elevate"
                  data-testid="button-sort-funding"
                >
                  Funding
                  <ArrowUpDown className="ml-2 h-3.5 w-3.5" />
                </Button>
              </TableHead>
              <TableHead className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort("projectsLaunched")}
                  className="hover-elevate"
                  data-testid="button-sort-projects"
                >
                  Projects
                  <ArrowUpDown className="ml-2 h-3.5 w-3.5" />
                </Button>
              </TableHead>
              <TableHead className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort("tokensCreated")}
                  className="hover-elevate"
                  data-testid="button-sort-tokens"
                >
                  Tokens
                  <ArrowUpDown className="ml-2 h-3.5 w-3.5" />
                </Button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedCreators.map((creator, index) => (
              <TableRow key={creator.id} className="hover-elevate" data-testid={`row-creator-${index}`}>
                <TableCell className="font-medium text-muted-foreground">
                  #{index + 1}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={creator.avatar} alt={creator.name} />
                      <AvatarFallback>{creator.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium" data-testid={`text-creator-name-${index}`}>{creator.name}</p>
                      <p className="text-sm text-muted-foreground">@{creator.handle}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="text-xs">
                    {creator.type}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-mono font-medium">
                  {creator.followers.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    {creator.weeklyGrowth >= 0 ? (
                      <TrendingUp className="h-3.5 w-3.5 text-green-500" />
                    ) : (
                      <TrendingDown className="h-3.5 w-3.5 text-red-500" />
                    )}
                    <span
                      className={`font-mono font-medium text-sm ${
                        creator.weeklyGrowth >= 0 ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {creator.weeklyGrowth >= 0 ? "+" : ""}
                      {creator.weeklyGrowth.toFixed(1)}%
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono font-medium">
                  {creator.engagement.toLocaleString()}
                </TableCell>
                <TableCell className="text-right font-mono font-medium">
                  ${creator.funding.toLocaleString()}
                </TableCell>
                <TableCell className="text-right font-mono font-medium">
                  {creator.projectsLaunched}
                </TableCell>
                <TableCell className="text-right font-mono font-medium">
                  {creator.tokensCreated}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
