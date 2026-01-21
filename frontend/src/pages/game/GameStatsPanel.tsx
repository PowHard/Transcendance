import { useEffect, useState } from "react";
import "../../css/game/game.css";
import "../../css/game/gameButton.css";
import "../../css/game/gameStats.css";
import { fetchGameStats, fetchGameMatches } from "./api";

type Props = {
    username: string;
};

export default function GameStatsPanel({ username }: Props) {
    const [stats, setStats] = useState<any>(null);
    const [matches, setMatches] = useState<any[]>([]);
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

            {/* MATCH HISTORY */}
            <h3>Recent Matches</h3>
            <ul className="match-history">
                {matches.map(match => {
                    const isWin = match.winner === "PLAYER1";

                    return (
                    <li
                        key={match.id}
                        className={`match-row ${isWin ? "win" : "loss"}`}
                    >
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
                    </li>
                    );
                })}
            </ul>
        </div>
    );
}
