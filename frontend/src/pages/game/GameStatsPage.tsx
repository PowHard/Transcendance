import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../../css/game/game.css";
import "../../css/game/gameButton.css";
import "../../css/game/gameStats.css";
import { fetchGameStats, fetchGameMatches } from "./api";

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

export default function GameStatsPage() {
    const navigate = useNavigate();
    const [username, setUsername] = useState<string | null>(null);

    useEffect(() => {
        const fetchMe = async () => {
            const token = localStorage.getItem("token");
            if (!token)
                return;

            const res = await fetch("/api/auth/me", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok)
                return;

            const data = await res.json();
            setUsername(data.username);
        };

        fetchMe();
    }, []);

    const [stats, setStats] = useState<GameStats | null>(null);
    const [matches, setMatches] = useState<GameMatch[]>([]);
    const [showAllMatches, setShowAllMatches] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!username)
            return;

        Promise.all([fetchGameStats(), fetchGameMatches()])
            .then(([statsData, matchesData]) => {
                setStats(statsData);
                setMatches(matchesData);
            })
            .finally(() => setLoading(false));
    }, [username, navigate]);

    if (loading)
        return <p className="stats-loading">Loading stats...</p>;

    if (!stats)
        return <p className="stats-empty">No stats available.</p>;

    const { level, xpInLevel } = computeProgress(stats.wins, stats.losses);

    const displayedMatches = showAllMatches
        ? matches
        : matches.slice(0, 1);

    return (
        <div className="game-page game-page--stats">
            <div className="game-stats-panel">
                <h2>{username}’s Pong Stats</h2>

                {/* STATS CARDS */}
                <div className="stats-cards">
                    <div>Games<strong>{stats.games}</strong></div>
                    <div>Wins<strong>{stats.wins}</strong></div>
                    <div>Losses<strong>{stats.losses}</strong></div>
                    <div>Win rate<strong>{stats.winRate}%</strong></div>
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
                                        {new Date(match.createdAt).toLocaleDateString()}
                                    </span>
                                </div>

                                <div className="match-body">
                                    <span className="match-opponent">
                                        {username} vs {match.player2Name}
                                    </span>

                                    <span className="match-score">
                                        {match.player1Score} : {match.player2Score}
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
                        {showAllMatches
                            ? "Hide full history"
                            : "View all match history"}
                    </button>
                )}

                <div className="game-footer">
                    <button
                        className="game-btn"
                        onClick={() => navigate(-1)}
                    >
                        BACK TO MENU
                    </button>
                </div>
            </div>
        </div>
    );
}
