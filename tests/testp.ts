import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Testp } from "../target/types/testp";
import { PublicKey } from "@solana/web3.js";

describe("testp", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.Testp as Program<Testp>;

  // 🔹 PDA derivation - MUST match Rust seed
  const [counterPda] = PublicKey.findProgramAddressSync(
    [
      Buffer.from("counter_v2"),  // ← CHANGED to match Rust
      provider.wallet.publicKey.toBuffer(),
    ],
    program.programId
  );

  it("Initializes and increments counter", async () => {

    // 🔹 Check if counter already exists, only initialize if needed
    let accountExists = false;
    try {
      const account = await program.account.counter.fetch(counterPda);
      accountExists = true;
      console.log("Counter already exists with count:", account.count.toNumber());
    } catch (err) {
      accountExists = false;
    }

    if (!accountExists) {
      console.log("Initializing counter...");
      const initTx = await program.methods
        .initialize()
        .accounts({
          counter: counterPda,
          authority: provider.wallet.publicKey,
          systemProgram: anchor.web3.SystemProgram.programId,
        })
        .rpc();

      // Wait for confirmation
      await provider.connection.confirmTransaction(initTx, "confirmed");
      console.log("Counter initialized");
    }


    let account = await program.account.counter.fetch(counterPda);
    console.log("Counter value after init:", account.count.toNumber());

    // 🔹 Increment #1
    const inc1Tx = await program.methods
      .increment()
      .accounts({
        counter: counterPda,
        authority: provider.wallet.publicKey,
      })
      .rpc();

    await provider.connection.confirmTransaction(inc1Tx, "confirmed");

    account = await program.account.counter.fetch(counterPda);
    console.log("Counter after 1st increment:", account.count.toNumber());

    // 🔹 Increment #2
    const inc2Tx = await program.methods
      .increment()
      .accounts({
        counter: counterPda,
        authority: provider.wallet.publicKey,
      })
      .rpc();

    await provider.connection.confirmTransaction(inc2Tx, "confirmed");

    account = await program.account.counter.fetch(counterPda);
    console.log("Counter after 2nd increment:", account.count.toNumber());
  });
});