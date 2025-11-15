// named export
export class WalletManager {
    constructor() {
      this.wallets = {};
      this.inviteCodes = {};
    }
  
    createWallet(userId, username, email) {
      const walletId = "WALLET-" + Math.floor(Math.random() * 1000000);
      this.wallets[walletId] = { userId, username, email };
      return walletId;
    }
  
    createInvite(walletId) {
      const code = "INV-" + Math.floor(Math.random() * 1000000);
      this.inviteCodes[walletId] = code;
      return code;
    }
  
    getWalletIdByInvite(code) {
      return Object.keys(this.inviteCodes).find(walletId => this.inviteCodes[walletId] === code);
    }
  }
  