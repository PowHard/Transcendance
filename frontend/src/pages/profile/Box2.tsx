import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../css/profile/box.css";
import "../../css/profile/box2.css";
import game1 from "../../assets/avatars/pongGame.png";
// import game2 from "../../assets/avatars/game2.png";

const Box2: React.FC = () => {
  return (
  <div className="box box-gamezone">
   <h1 className="box-title">OUR GAME</h1>
    <div className="games-wrapper">
      <div className="games-box">
        <div className="game-item">
          <img src={game1} alt="Game 1" />
          <div className="spacer" />
          {/* <Link to="/game/menu" className="btn btn-active">Start Pong</Link> */}
          <button
            className="btn btn-active"
            onClick={() => {
              window.location.href = "/game/menu";
            }}
          >
            Start Pong
          </button>
        </div>
      </div>
   </div>
</div>
  );
};

export default Box2;
