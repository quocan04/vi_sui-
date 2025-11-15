import React, { useState } from "react";

export default function InviteCodeForm({ walletManager, onEnterWallet }) {
  const [inviteCode, setInviteCode] = useState("");

  const handleSubmit = () => {
    // Kiểm tra mã mời hợp lệ
    const walletId = walletManager.getWalletIdByInvite(inviteCode);
    if (walletId) {
      const walletInfo = walletManager.wallets[walletId];
      onEnterWallet({ walletId, ...walletInfo }); // chuyển vào ví
    } else {
      alert("Mã mời không tồn tại hoặc không hợp lệ!");
    }
  };

  const containerStyle = {
    maxWidth: 450,
    margin: "40px auto",
    padding: 30,
    backgroundColor: "#0b6186",
    borderRadius: 15,
    color: "white",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
    textAlign: "center",
    fontFamily: "Arial, sans-serif"
  };

  const inputStyle = {
    width: "100%",
    marginBottom: 15,
    padding: 10,
    borderRadius: 6,
    border: "none",
    fontSize: 16
  };

  const btnStyle = {
    padding: "12px 25px",
    marginTop: 10,
    backgroundColor: "#00bfff",
    color: "white",
    border: "none",
    borderRadius: 6,
    fontSize: 16,
    cursor: "pointer"
  };

  return (
    <div style={containerStyle}>
      <h2>Nhập mã mời</h2>
      <input
        type="text"
        placeholder="Mã mời"
        value={inviteCode}
        onChange={(e) => setInviteCode(e.target.value)}
        style={inputStyle}
      />
      <button style={btnStyle} onClick={handleSubmit}>Xác nhận</button>
    </div>
  );
}
