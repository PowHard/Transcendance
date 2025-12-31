import React from "react";
import "../../css/profile/box.css";
import "../../css/profile/box2.css";
import game1 from "../../assets/avatars/fortnite.avif";
import game2 from "../../assets/avatars/fortnite.png";



const Box2: React.FC = () => {
  return (
    <div className="box box-gamezone">
      <h1 className="box-title">Game Zone</h1>

      <div className="game-cards">
        {/* Game 1 */}
        <div className="game-card">
          <img src={game1} alt="Game 1" />
          <div className="spacer" />
          <a href="/game" className="btn btn-active">More!</a>
        </div>

        {/* Game 2 */}
        <div className="game-card">
          <img src={game2} alt="Game 2" />
          <div className="spacer" />
          <button className="btn btn-disabled" disabled>Coming Soon!</button>
        </div>
      </div>
    </div>
  );
};

export default Box2;
