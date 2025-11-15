import React, { useState } from "react";
import WalletDashboard from "./WalletDashboard";

// Giả lập WalletManager
class WalletManager {
  constructor() {
    this.wallets = {};
    this.inviteCodes = {};
  }

  createWallet(userId, username, email) {
    const walletId = "WALLET-" + Math.floor(Math.random() * 1000000);
    this.wallets[walletId] = { userId, username, email, walletId };
    return this.wallets[walletId];
  }

  createInvite(walletId) {
    const code = "INV-" + Math.floor(Math.random() * 1000000);
    this.inviteCodes[walletId] = code;
    return code;
  }
}

const walletManager = new WalletManager();

export default function CreateWalletFlow() {
  const [step, setStep] = useState(1);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [walletInfo, setWalletInfo] = useState(null);

  // Giả lập userId (đã login)
  const currentUserId = "USER-" + Math.floor(Math.random() * 10000);

  const onContinueFromWelcome = () => setStep(2);

  const onContinueFromTerms = () => {
    if (!agreeTerms) return alert("Bạn phải đồng ý điều khoản để tiếp tục!");
    setStep(3);
  };

  const onCreateWallet = () => {
    if (!username.trim() || !email.trim()) {
      return alert("Vui lòng điền đầy đủ thông tin");
    }

    const wallet = walletManager.createWallet(currentUserId, username, email);
    setWalletInfo(wallet);
    setStep(4); // chuyển sang Dashboard
  };

  // Khi bước 4 thì hiển thị WalletDashboard
  if (step === 4 && walletInfo) {
    return <WalletDashboard wallet={walletInfo} walletManager={walletManager} />;
  }

  // Styles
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
      {step === 1 && (
        <>
          <h2>Chào mừng bạn đến với Ví đầu tư bền vững</h2>
          <p>Bắt đầu hành trình đầu tư an toàn và bền vững.</p>
          <button style={btnStyle} onClick={onContinueFromWelcome}>Tiếp tục</button>
        </>
      )}

      {step === 2 && (
        <>
          <h2>Đồng ý với điều khoản</h2>
          <label style={{ display: "block", marginBottom: 20 }}>
            <input type="checkbox" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} /> Tôi đồng ý với các điều khoản và điều kiện
          </label>
          <button style={btnStyle} disabled={!agreeTerms} onClick={onContinueFromTerms}>Tiếp tục</button>
        </>
      )}

      {step === 3 && (
        <>
          <h2>Điền thông tin ví</h2>
          <input type="text" placeholder="Tên người dùng" value={username} onChange={(e) => setUsername(e.target.value)} style={inputStyle} />
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
          <button style={btnStyle} onClick={onCreateWallet}>Tạo ví</button>
        </>
      )}
    </div>
  );
}
