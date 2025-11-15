module 0x0::wallet_manager {
    use sui::object::{UID, new};
    use sui::transfer;
    use sui::tx_context::{TxContext, sender};

    public struct Wallet has key, store {
        id: UID,
        user: address,
        name: vector<u8>,
        email: vector<u8>,
    }

    public entry fun create_wallet(user: address, name: vector<u8>, email: vector<u8>, ctx: &mut TxContext) {
        let id = new(ctx);
        let wallet = Wallet {
            id,
            user,
            name,
            email,
        };
        transfer::transfer(wallet, sender(ctx));
    }

    public entry fun join_wallet_via_invite(user: address, _invite_code: vector<u8>, ctx: &mut TxContext) {
        let id = new(ctx);
        let wallet = Wallet {
            id,
            user,
            name: b"FromInviteCode",
            email: b"invite@example.com",
        };
        transfer::transfer(wallet, sender(ctx));
    }

    public fun wallet_exists(wallet: &Wallet, user: address): bool {
        wallet.user == user
    }
}
