import * as web3 from '@solana/web3.js';
import * as token from '@solana/spl-token';
import { Program, AnchorProvider, Wallet } from '@coral-xyz/anchor';
import { IDL } from '../target/types/memecoin';
import BN from 'bn.js';

async function main() {
    // Connect to devnet
    const connection = new web3.Connection(web3.clusterApiUrl('devnet'));
    
    // Initialize provider
    const wallet = new Wallet(web3.Keypair.generate());
    const provider = new AnchorProvider(connection, wallet, {});
    
    // Create mint account
    const mint = await token.createMint(
        connection,
        wallet.payer,
        wallet.publicKey,
        null,
        9 // 9 decimals like most tokens
    );

    // Create token account
    const tokenAccount = await token.getOrCreateAssociatedTokenAccount(
        connection,
        wallet.payer,
        mint,
        wallet.publicKey
    );

    // Initialize program
    const program = new Program(IDL, 'your_program_id', provider);
    
    // Initialize token with metadata
    await program.methods
        .initialize(
            "MyMemeCoin",
            "MEME",
            new BN("1000000000") // 1 billion tokens
        )
        .accounts({
            mint: mint,
            tokenAccount: tokenAccount.address,
            authority: wallet.publicKey,
            tokenProgram: token.TOKEN_PROGRAM_ID,
            systemProgram: web3.SystemProgram.programId,
        })
        .rpc();

    console.log(`Token mint: ${mint.toBase58()}`);
    console.log(`Token account: ${tokenAccount.address.toBase58()}`);
}

main().catch(console.error); 