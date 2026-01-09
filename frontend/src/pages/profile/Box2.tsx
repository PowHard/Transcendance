import React from "react";
import { Link } from "react-router-dom";
import "../../css/profile/box.css";
import "../../css/profile/box2.css";
import game1 from "../../assets/avatars/pongGame.png";
import game2 from "../../assets/avatars/fortnite.png";



const Box2: React.FC = () => {
  return (
  <div className="box box-gamezone">
  <h1 className="box-title">OUR GAME</h1>

  <div className="games-wrapper">
    {/* Single box για όλα τα παιχνίδια */}
    <div className="games-box">
      {/* Game 1 */}
      <div className="game-item">
        <img src={game1} alt="Game 1" />
        <div className="spacer" />
        <Link to="/game" className="btn btn-active">Start Pong</Link>
      </div>

      {/* Game 2 */}
      <div className="game-item">
        <img src={game2} alt="Game 2" />
        <div className="spacer" />
        <button className="btn btn-disabled" disabled>Coming Soon!</button>
      </div>
    </div>
  </div>
</div>
  );
};

export default Box2;
