type Props = {
  onStartGame: (week: number) => void;
};

export default function StarQueenHub({ onStartGame }: Props) {
  return (
    <div className="cosmic-shell">

      {/* SIDEBAR */}
      <aside className="hero-sidebar">
        <div className="brand-mark">⭐ STAR QUEEN HUB</div>

        <p className="guide-quote">
          Choose a learning galaxy to begin your adventure
        </p>

        <div className="progress-grid">
          <span>⭐</span>
          <span>⭐</span>
          <span className="empty-star">⭐</span>
          <span className="empty-star">⭐</span>
        </div>
      </aside>

      {/* MAIN AREA */}
      <main className="activity-dashboard">

        <div className="dashboard-banner">
          <div>
            <h1>Welcome, Explorer</h1>
            <p>Select a week to begin your mission.</p>
          </div>
        </div>

        {/* 🌌 WEEK SELECT GRID */}
        <section className="branch-grid">

          <button onClick={() => onStartGame(1)} className="branch-card">
            <div className="branch-icon">🧚‍♀️</div>
            <h2>Week 1</h2>
            <p>Letters A–F + Numbers 1–4</p>
          </button>

          <button onClick={() => onStartGame(6)} className="branch-card">
            <div className="branch-icon">🚀</div>
            <h2>Week 6</h2>
            <p>Letters G–K + Numbers 5–8</p>
          </button>

          <button onClick={() => onStartGame(11)} className="branch-card">
            <div className="branch-icon">🪐</div>
            <h2>Week 11</h2>
            <p>Letters L–P + Numbers 9–12</p>
          </button>

          <button onClick={() => onStartGame(16)} className="branch-card">
            <div className="branch-icon">⭐</div>
            <h2>Week 16</h2>
            <p>Letters Q–U + Numbers 13–16</p>
          </button>

          <button onClick={() => onStartGame(21)} className="branch-card">
            <div className="branch-icon">🌌</div>
            <h2>Week 21</h2>
            <p>Mastery Mode</p>
          </button>

        </section>
      </main>
    </div>
  );
}