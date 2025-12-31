# Migration to Devnet with Phantom Wallet

**Date:** December 28, 2025
**Purpose:** Convert the Solana counter application from localnet/Backpack to devnet/Phantom

---

## Overview

The application has been updated to:
- ✅ Connect to **Solana Devnet** instead of localnet
- ✅ Use **Phantom wallet** instead of Backpack wallet
- ✅ Maintain all existing functionality

---

## File Changes

### 1. `index.html` - Main Application File

#### Change 1: Network Configuration
**Location:** Line 94-97 (CONFIG section)

**Before:**
```javascript
const PROGRAM_ID = new PublicKey(
  "LGjdN5dPbKyTnqSQuv9Vs5RbEoYDYLQmf2sDRNiriCU"
);
const connection = new Connection("http://127.0.0.1:8899");
```

**After:**
```javascript
const PROGRAM_ID = new PublicKey(
  "LGjdN5dPbKyTnqSQuv9Vs5RbEoYDYLQmf2sDRNiriCU"
);
const connection = new Connection("https://api.devnet.solana.com");
```

**Explanation:** 
- Changed from local validator (127.0.0.1:8899) to Solana's official devnet RPC endpoint
- Program ID remains the same (you may need to redeploy if not already on devnet)

#### Change 2: Wallet Connection Logic
**Location:** Lines 124-140 (CONNECT WALLET section)

**Before:**
```javascript
/* ================== CONNECT WALLET ================== */
document.getElementById("connect").onclick = async () => {
  if (!window.backpack || !window.backpack.solana) {
    alert("Backpack wallet not found");
    return;
  }
  await window.backpack.solana.connect();
  
  provider = new anchor.AnchorProvider(
    connection,
    window.backpack.solana,
    { commitment: "confirmed" }
  );
  anchor.setProvider(provider);
  
  program = new anchor.Program(idl, PROGRAM_ID, provider);
  
  document.getElementById("increment").disabled = false;
  log("✅ Backpack connected");
};
```

**After:**
```javascript
/* ================== CONNECT WALLET ================== */
document.getElementById("connect").onclick = async () => {
  if (!window.phantom || !window.phantom.solana) {
    alert("Phantom wallet not found. Please install it from https://phantom.app");
    return;
  }
  
  try {
    await window.phantom.solana.connect();
    
    provider = new anchor.AnchorProvider(
      connection,
      window.phantom.solana,
      { commitment: "confirmed" }
    );
    anchor.setProvider(provider);
    
    program = new anchor.Program(idl, PROGRAM_ID, provider);
    
    document.getElementById("increment").disabled = false;
    log("✅ Phantom wallet connected to devnet");
    log("📍 Connected address: " + window.phantom.solana.publicKey.toBase58());
  } catch (error) {
    log("❌ Connection failed: " + error.message);
  }
};
```

**Changes Made:**
- Changed from `window.backpack.solana` to `window.phantom.solana`
- Added installation link to Phantom wallet in alert message
- Wrapped logic in try-catch for better error handling
- Added confirmation message showing devnet and connected address
- Improved error messages with exception details

---

## Prerequisites for Devnet

### 1. Install Phantom Wallet
- Download from: https://phantom.app
- Available for Chrome, Firefox, Edge, and Safari browsers

### 2. Switch Network in Phantom
1. Open Phantom extension
2. Click the network dropdown (top-left, shows current network)
3. Select **"Devnet"** (or configure custom RPC if needed)

### 3. Get Devnet SOL (for transaction fees)
Use the devnet faucet to get test SOL:
```bash
solana airdrop 2 <YOUR_WALLET_ADDRESS> --url devnet
```

Or use: https://faucet.solana.com/

---

## Program Deployment Status

⚠️ **Important:** Before testing, ensure your program is deployed to devnet.

### If program is NOT deployed to devnet yet:

Deploy using Anchor:
```bash
anchor deploy --provider.cluster devnet
```

Then update the `PROGRAM_ID` in `index.html` with the new deployed address.

### If program IS already deployed to devnet:

The current `PROGRAM_ID` in the code should work as-is.

---

## Testing the Changes

1. **Open the application:** Load `index.html` in your browser
2. **Connect wallet:** Click "Connect Phantom" button
3. **Phantom prompt:** Approve the connection in the Phantom popup
4. **Verify connection:** Check that "✅ Phantom wallet connected to devnet" appears in the log
5. **Initialize counter:** Click "Increment Counter" (will initialize if not exists)
6. **Increment:** Subsequent clicks will increment the counter

---

## Configuration Summary

| Setting | Localnet (Old) | Devnet (New) |
|---------|---|---|
| **Network** | Local validator | https://api.devnet.solana.com |
| **Wallet** | Backpack | Phantom |
| **RPC Endpoint** | 127.0.0.1:8899 | https://api.devnet.solana.com |
| **Program ID** | LGjdN5dPbKyTnqSQuv9Vs5RbEoYDYLQmf2sDRNiriCU | (same - if deployed) |
| **SOL Type** | Local test SOL | Devnet test SOL (from faucet) |

---

## Troubleshooting

### "Phantom wallet not found"
- Install Phantom from https://phantom.app
- Refresh the page after installing
- Ensure Phantom is pinned/enabled in browser extensions

### "Connection failed: User rejected"
- Check the Phantom popup window and approve the connection
- Make sure you're on devnet network in Phantom settings

### Transaction fails with "account not found"
- Ensure you have devnet SOL (use faucet)
- Verify the counter account hasn't been closed
- Check that program is actually deployed to devnet

### Different transaction behavior
- Devnet transactions may be slower (2-5 seconds)
- Devnet SOL has no value (it's test SOL only)
- Devnet state can be reset/reset without warning

---

## Rollback to Localnet (if needed)

Revert `index.html` and restore:
- Network: `http://127.0.0.1:8899`
- Wallet: `window.backpack.solana`
- Alert text: Reference Backpack instead of Phantom

---

## Next Steps

1. ✅ Changes applied to `index.html`
2. 🔲 Verify program is deployed to devnet (or redeploy if needed)
3. 🔲 Test with Phantom wallet on devnet
4. 🔲 Get devnet SOL from faucet if needed
5. 🔲 Test increment functionality

---

**No other files needed changes** for this migration. The Anchor configuration and Rust code remain unchanged.
