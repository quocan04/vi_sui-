import React, { useState } from "react";
import Home from "./components/Home";
import CreateWalletForm from "./components/CreateWalletForm";
import NewWalletForm from "./components/NewWalletForm";
import InviteCodeForm from "./components/InviteCodeForm";
import TermsForm from "./components/TermsForm";
import WalletDashboard from "./components/WalletDashboard";
import { WalletManager } from "./components/WalletManager";
const walletManager = new WalletManager();

function App() {
  const [step, setStep] = useState("home");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [currentWallet, setCurrentWallet] = useState(null);

  const currentUserId = "USER-" + Math.floor(Math.random() * 10000); // giả lập user đã login

  return (
    <div>
      {step === "home" && <Home onClickCreate={() => setStep("create")} />}

      {step === "create" && (
        <CreateWalletForm
          onCreateNew={() => setStep("newWallet")}
          onJoinViaCode={() => setStep("inviteCode")}
        />
      )}

      {step === "newWallet" && (
        <NewWalletForm
          username={username}
          setUsername={setUsername}
          email={email}
          setEmail={setEmail}
          agreeTerms={agreeTerms}
          setAgreeTerms={setAgreeTerms}
          onContinue={() => {
            if (!agreeTerms) return;
            const wallet = walletManager.createWallet(currentUserId);
            setCurrentWallet(wallet);
            setStep("dashboard");
          }}
        />
      )}

      {step === "inviteCode" && (
        <InviteCodeForm
          inviteCode=""
          setInviteCode={() => {}}
          onValidCode={() => setStep("terms")}
        />
      )}

      {step === "terms" && (
        <TermsForm
          agreeTerms={agreeTerms}
          setAgreeTerms={setAgreeTerms}
          onContinue={() => {
            alert("Đồng ý nội quy, chuyển sang dashboard.");
            setStep("dashboard");
          }}
        />
      )}

      {step === "dashboard" && currentWallet && (
        <WalletDashboard wallet={currentWallet} walletManager={walletManager} />
      )}
    </div>
  );
}

export default App;
