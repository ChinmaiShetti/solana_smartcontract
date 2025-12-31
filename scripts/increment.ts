import * as anchor from "@coral-xyz/anchor";
import { PublicKey } from "@solana/web3.js";
import { Testp } from "../target/types/testp";

async function main() {
  // 🔹 Load provider (wallet + connection)
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.Testp as anchor.Program<Testp>;

  // 🔹 Derive PDA (same logic as before)
  const [counterPda] = PublicKey.findProgramAddressSync(
    [
      Buffer.from("counter_v2"),
      provider.wallet.publicKey.toBuffer(),
    ],
    program.programId
  );

  console.log("Counter PDA:", counterPda.toBase58());

  // 🔹 Call increment
  const tx = await program.methods
    .increment()
    .accounts({
      counter: counterPda,
      authority: provider.wallet.publicKey,
    } as any)
    .rpc();

  console.log("Transaction signature:", tx);

  // 🔹 Fetch updated account
  const account = await program.account.counter.fetch(counterPda);
  console.log("Updated counter value:", account.count.toNumber());
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});

