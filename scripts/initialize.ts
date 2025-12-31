import * as anchor from "@coral-xyz/anchor";
import { PublicKey } from "@solana/web3.js";
import { Testp } from "../target/types/testp";

async function main() {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.Testp as anchor.Program<Testp>;

  const [counterPda] = PublicKey.findProgramAddressSync(
    [
      Buffer.from("counter_v2"),
      provider.wallet.publicKey.toBuffer(),
    ],
    program.programId
  );

  console.log("Initializing Counter PDA:", counterPda.toBase58());

  const tx = await program.methods
    .initialize()
    .accounts({
      counter: counterPda,
      authority: provider.wallet.publicKey,
      systemProgram: anchor.web3.SystemProgram.programId,
    } as any)
    .rpc();

  console.log("Initialize transaction:", tx);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
