import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRightLeft, GitBranch, Rocket, ExternalLink } from "lucide-react";

export default function Tools() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Creator Tools</h1>
        <p className="text-muted-foreground">
          Essential tools for Web3 creators to launch, manage, and grow
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="p-6 hover-elevate transition-all">
          <div className="space-y-4">
            <div className="p-3 bg-primary/10 rounded-lg w-fit">
              <ArrowRightLeft className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Token Swap</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Swap tokens with smart routing across multiple DEXs for the best rates
              </p>
            </div>
            <Button className="w-full" disabled>
              <span>Coming Soon</span>
            </Button>
          </div>
        </Card>

        <Card className="p-6 hover-elevate transition-all">
          <div className="space-y-4">
            <div className="p-3 bg-primary/10 rounded-lg w-fit">
              <GitBranch className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Cross-Chain Bridge</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Transfer assets securely across different blockchain networks
              </p>
            </div>
            <Button className="w-full" disabled>
              <span>Coming Soon</span>
            </Button>
          </div>
        </Card>

        <Card className="p-6 hover-elevate transition-all">
          <div className="space-y-4">
            <div className="p-3 bg-primary/10 rounded-lg w-fit">
              <Rocket className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Launch Creator Token</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Create and launch your own creator token with built-in utilities
              </p>
            </div>
            <Button className="w-full" disabled>
              <span>Coming Soon</span>
            </Button>
          </div>
        </Card>
      </div>

      <Card className="p-8 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl font-bold">Need More Tools?</h2>
          <p className="text-muted-foreground">
            We're constantly building new tools for creators. Have a suggestion or want to integrate your own tool?
          </p>
          <Button variant="outline" size="lg">
            <ExternalLink className="mr-2 h-4 w-4" />
            Contact Us
          </Button>
        </div>
      </Card>
    </div>
  );
}
