import React from "react";

export default function Home({ onClickCreate }) {
  return (
    <div className="form fadeIn">
      <h1 className="bounce">Ví đầu tư bền vững</h1>
      <button className="btn" onClick={onClickCreate}>
        Ví đầu tư bền vững
      </button>
    </div>
  );
}
