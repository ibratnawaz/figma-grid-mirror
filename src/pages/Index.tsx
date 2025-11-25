import FinancialGrid from "@/components/FinancialGrid";

const Index = () => {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Financial Portfolio Summary</h1>
          <p className="text-muted-foreground">Account performance and unrealized gains/losses</p>
        </div>
        <div className="bg-card rounded-lg shadow-sm border border-border p-6">
          <FinancialGrid />
        </div>
      </div>
    </div>
  );
};

export default Index;
