import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Testp } from "../target/types/testp";
import { Keypair } from "@solana/web3.js";

describe("testp", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.Testp as Program<Testp>;

  it("Initializes and increments counter", async () => {
    const counter = Keypair.generate();

    // Initialize
    await program.methods
      .initialize()
      .accounts({
        counter: counter.publicKey,
        user: provider.wallet.publicKey,
      })
      .signers([counter])
      .rpc();

    let account = await program.account.counter.fetch(counter.publicKey);
    console.log("Counter value after init:", account.count.toNumber());

    // Increment
    await program.methods
      .increment()
      .accounts({
        counter: counter.publicKey,
      })
      .rpc();

    account = await program.account.counter.fetch(counter.publicKey);
    console.log("Counter value after increment:", account.count.toNumber());
  });
});
