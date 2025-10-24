import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, LayoutDashboard, Star } from "lucide-react";

export default function Dashboards() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Custom Dashboards</h1>
          <p className="text-muted-foreground">
            Create personalized views with your favorite creators and metrics
          </p>
        </div>
        <Button disabled>
          <Plus className="mr-2 h-4 w-4" />
          Create Dashboard
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="p-6 hover-elevate transition-all cursor-pointer">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-primary/10 rounded-lg">
                <LayoutDashboard className="h-5 w-5 text-primary" />
              </div>
              <Star className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Top NFT Creators</h3>
              <p className="text-sm text-muted-foreground">
                Track your favorite NFT artists on Zora
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>12 creators</span>
              <span>•</span>
              <span>Last updated 2h ago</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 hover-elevate transition-all cursor-pointer">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-primary/10 rounded-lg">
                <LayoutDashboard className="h-5 w-5 text-primary" />
              </div>
              <Star className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Base Ecosystem</h3>
              <p className="text-sm text-muted-foreground">
                Monitor top builders on Base L2
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>8 creators</span>
              <span>•</span>
              <span>Last updated 1h ago</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 hover-elevate transition-all cursor-pointer">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-primary/10 rounded-lg">
                <LayoutDashboard className="h-5 w-5 text-primary" />
              </div>
              <Star className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Meme Coin Watch</h3>
              <p className="text-sm text-muted-foreground">
                Follow trending meme coin creators
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>15 creators</span>
              <span>•</span>
              <span>Last updated 30m ago</span>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-8 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="p-4 bg-primary/10 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
            <Plus className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">Create Your First Dashboard</h2>
          <p className="text-muted-foreground">
            Build custom dashboards to track specific creators, categories, or metrics that matter most to you
          </p>
          <Button size="lg" disabled>
            Get Started
          </Button>
        </div>
      </Card>
    </div>
  );
}
