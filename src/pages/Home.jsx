import GameCard from "../components/GameCard";

export default function Home() {
  return (
    <div className="grid gap-6 max-w-xl mx-auto py-12">

      <GameCard
        title="🎰 Slots"
        description="Spin and win"
        to="/slots"
      />

      <GameCard
        title="🚀 Aviator"
        description="Cash out before crash"
        to="/aviator"
      />

    </div>
  );
}