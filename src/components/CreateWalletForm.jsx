import React from "react";

export default function CreateWalletForm({ onCreateNew, onJoinViaCode }) {
  return (
    <div className="form fadeIn">
      <h2>Hãy lựa chọn</h2>
      <button className="btn" onClick={onCreateNew}>
        Tạo ví mới
      </button>
      <button className="btn" onClick={onJoinViaCode}>
        Tham gia qua mã mời
      </button>
    </div>
  );
}