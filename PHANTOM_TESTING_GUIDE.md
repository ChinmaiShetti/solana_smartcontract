# Phantom Wallet Testing Guide - Devnet

## ✅ Completed Steps

1. ✅ Updated `index.html` for Phantom + Devnet
2. ✅ Updated `Anchor.toml` to use devnet
3. ✅ Deployed program to devnet: **LGjdN5dPbKyTnqSQuv9Vs5RbEoYDYLQmf2sDRNiriCU**
4. ✅ You have 2 SOL in Phantom wallet

---

## 🚀 How to Test Now

### Step 1: Verify Phantom is on Devnet
1. Open **Phantom wallet extension** in your browser
2. Click the **network dropdown** (top-left corner)
3. Ensure **"Devnet"** is selected
4. You should see your **2 SOL balance**

### Step 2: Open the Application
1. Open `index.html` in your web browser
2. You should see the UI with:
   - "Connect Backpack" button (will be relabeled once you connect)
   - "Increment Counter" button (disabled until connected)
   - Log area showing "Waiting..."

### Step 3: Connect Phantom
1. Click the **"Connect Phantom"** button
2. Phantom will show a **connection approval popup**
3. Click **"Approve"** or **"Connect"**
4. The log should show:
   ```
   ✅ Phantom wallet connected to devnet
   📍 Connected address: [your wallet address]
   ```
5. The "Increment Counter" button should now be **enabled**

### Step 4: Test Increment Function
1. Click the **"Increment Counter"** button
2. Phantom may ask for transaction approval (first time)
3. Wait for transaction confirmation (~2-5 seconds on devnet)
4. Log should show:
   - `✅ Counter initialized` (first time only)
   - `🔼 Counter incremented`
5. Click again to verify counter increments

---

## 📊 Expected Behavior

| Action | Expected Result |
|--------|-----------------|
| Click "Connect" | Phantom popup appears |
| Approve connection | Connected wallet shown, Increment button enabled |
| Click "Increment" | Transaction sent, counter value increases |
| Click again | Counter increments without reinitializing |

---

## ⚠️ Troubleshooting

### "Phantom wallet not found"
- ✅ You installed Phantom
- Make sure the extension is **enabled** in browser
- Try **refreshing** the page
- Check the extension appears in top-right corner

### "Connection failed"
- Check Phantom is on **Devnet** network
- Approve the connection request in Phantom popup
- Check browser console for errors (F12 → Console)

### Transaction fails / "Account not found"
- Ensure you're on **Devnet** in Phantom
- Wait a moment and try again (devnet can be slow)
- Verify you have SOL balance (should show ~2 SOL)

### Transaction times out
- Devnet can be congested
- Wait 5-10 seconds and try again
- Check Phantom shows the transaction as pending

---

## 🔍 Where to Find Things

**Application file:** `index.html`
- Change it in a text editor
- Refresh browser to see changes

**Program ID:** `LGjdN5dPbKyTnqSQuev9Vs5RbEoYDYLQmf2sDRNiriCU`
- Already deployed to devnet
- Already in the code

**Network:** `https://api.devnet.solana.com`
- Already set in the code

---

## 📝 Configuration Reference

```
Network:        Devnet (https://api.devnet.solana.com)
Wallet:         Phantom
Program ID:     LGjdN5dPbKyTnqSQuv9Vs5RbEoYDYLQmf2sDRNiriCU
RPC Endpoint:   https://api.devnet.solana.com
Your Balance:   ~2 SOL (in Phantom)
```

---

## ✨ Next Steps After Testing

Once you verify increment works:
1. You can deploy to mainnet (requires real SOL)
2. Share the app URL with others
3. Deploy frontend to hosting service
4. Update README.md with Phantom setup instructions

---

**Ready to test! Open `index.html` in your browser and click "Connect Phantom"**
