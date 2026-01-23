import { useEffect, useState } from "react";
import "../../css/game/game.css";
import "../../css/game/gameButton.css";
import "../../css/game/gameStats.css";
import { fetchGameStats, fetchGameMatches } from "./api";

type Props = {
    username: string;
};

//stat types setting -> frontend can predicts the data type
type GameStats = {
    games: number;
    wins: number;
    losses: number;
    winRate: number;
};

type GameMatch = {
    id: number;
    player2Name: string;
    player1Score: number;
    player2Score: number;
    winner: "PLAYER1" | "PLAYER2";
    createdAt: string;
};

function computeProgress(wins: number, losses: number) {
    const xp = wins * 20 + losses * 5;
    const level = Math.floor(xp / 100) + 1;
    const xpInLevel = xp % 100;

    return { xp, level, xpInLevel };
}

export default function GameStatsPanel({ username }: Props) {
    const [stats, setStats] = useState<GameStats | null>(null);
    const [matches, setMatches] = useState<GameMatch[]>([]);
    const [showAllMatches, setShowAllMatches] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([fetchGameStats(), fetchGameMatches()])
            .then(([statsData, matchesData]) => {
                setStats(statsData);
                setMatches(matchesData);
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading)
        return <p className="stats-loading">Loading stats...</p>;

    if (!stats)
        return <p className="stats-empty">No stats available.</p>;

    const { xp, level, xpInLevel } = computeProgress(
        stats.wins, stats.losses
    );

    const displayedMatches = showAllMatches
        ? matches
        : matches.slice(0, 1);

    return (
        <div className="game-stats-panel">
            <h2>Your Pong Stats</h2>

            {/* STATS CARDS */}
            <div className="stats-cards">
                <div>
                    Games
                    <strong>{stats.games}</strong>
                </div>
                <div>
                    Wins
                    <strong>{stats.wins}</strong>
                </div>
                <div>
                    Losses
                    <strong>{stats.losses}</strong>
                </div>
                <div>
                    Win rate
                    <strong>{stats.winRate}%</strong>
                </div>
            </div>

            {/* PROGRESSION */}
            <div className="stats-progression">
                <div className="level-row">
                    <span>Level</span>
                    <strong>{level}</strong>
                </div>

                <div className="xp-bar">
                    <progress value={xpInLevel} max={100} />
                    <span>{xpInLevel} / 100 XP</span>
                </div>
            </div>

            {/* MATCH HISTORY */}
            <h3>Match History</h3>

            <ul className="match-history">
                {displayedMatches.map(match => {
                    const isWin = match.winner === "PLAYER1";

                    return (
                    <li
                        key={match.id}
                        className={`match-row ${isWin ? "win" : "loss"}`}
                    >
                        <div className="match-header">
                            <span className="match-date">
                                {new Date(match.createdAt).toLocaleDateString(undefined, {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                })}
                            </span>
                        </div>

                        <div className="match-body">
                            <span className="match-opponent">
                                {username} vs {match.player2Name}
                            </span>

                            <span className="match-score">
                                <span className="you-score">{match.player1Score}</span>
                                <span className="score-sep">:</span>
                                <span className="opponent-score">{match.player2Score}</span>
                            </span>

                            <span className="match-result">
                                {isWin ? "WIN" : "LOSS"}
                            </span>
                        </div>
                    </li>
                    );
                })}
            </ul>

            <p>Matches count: {matches.length}</p>
            {matches.length > 1 && (
            <button
                className="game-btn secondary"
                onClick={() => setShowAllMatches(v => !v)}
            >
                {showAllMatches ? "Hide full history" : "View all match history"}
            </button>
            )}
        </div>
    );
}
