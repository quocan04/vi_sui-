import React, { useState } from "react";

export default function WalletDashboard({ wallet, walletManager }) {
  const [inviteCode, setInviteCode] = useState(wallet.inviteCode || "");

  const handleCreateInvite = () => {
    const code = walletManager.createInvite(wallet.walletId);
    setInviteCode(code);
  };

  const btnStyle = {
    padding: "10px 20px",
    margin: 10,
    borderRadius: 8,
    border: "none",
    fontSize: 16,
    cursor: "pointer",
    transition: "all 0.3s",
  };

  const btnPrimary = { ...btnStyle, backgroundColor: "#00bfff", color: "white" };
  const btnSecondary = { ...btnStyle, backgroundColor: "#0b6186", color: "white", border: "1px solid white" };
  const btnInvite = { ...btnStyle, backgroundColor: "#f39c12", color: "white" };

  return (
    <div style={{ textAlign: "center", padding: 50, fontFamily: "Arial, sans-serif", backgroundColor: "#f4f4f4", minHeight: "100vh" }}>
      <div style={{ backgroundColor: "#0b6186", color: "white", borderRadius: 15, padding: 30, maxWidth: 500, margin: "auto", boxShadow: "0 8px 20px rgba(0,0,0,0.3)" }}>
        <h1>Ví của bạn: {wallet.walletId}</h1>
        <p>Người dùng: {wallet.username} ({wallet.userId})</p>

        <div>
          <button style={btnPrimary} onClick={handleCreateInvite}>Tạo mã mời</button>
          <button style={btnSecondary}>Nút 2</button>
          <button style={btnSecondary}>Nút 3</button>
          <button style={btnSecondary}>Nút 4</button>
        </div>

        {inviteCode && <div style={{ marginTop: 20, padding: 15, backgroundColor: "#ffffff22", borderRadius: 8, fontWeight: "bold" }}>Mã mời: {inviteCode}</div>}
      </div>
    </div>
  );
}
