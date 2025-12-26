import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Testp } from "../target/types/testp";
import { PublicKey } from "@solana/web3.js";

describe("testp", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.Testp as Program<Testp>;

  // 🔹 PDA derivation (single source of truth)
  const [counterPda] = PublicKey.findProgramAddressSync(
    [
      Buffer.from("counter"),
      provider.wallet.publicKey.toBuffer(),
    ],
    program.programId
  );

  it("Initializes and increments counter", async () => {

    // 🔹 Initialize counter
    await program.methods
      .initialize()
      .accounts({
        counter: counterPda,
        authority: provider.wallet.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .rpc();

    let account = await program.account.counter.fetch(counterPda);
    console.log("Counter value after init:", account.count.toNumber());

    // 🔹 Increment #1
    await program.methods
      .increment()
      .accounts({
        counter: counterPda,
        authority: provider.wallet.publicKey,
      })
      .rpc();

    // 🔹 Increment #2
    await program.methods
      .increment()
      .accounts({
        counter: counterPda,
        authority: provider.wallet.publicKey,
      })
      .rpc();

    account = await program.account.counter.fetch(counterPda);
    console.log("Counter value after 2 increments:", account.count.toNumber());
  });
});
