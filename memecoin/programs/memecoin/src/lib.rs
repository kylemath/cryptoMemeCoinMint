use anchor_lang::prelude::*;

declare_id!("EZYzpZUwTTEjdMiCet5iDFQt8DgK5FWq2gJkpmVpgzLU");

#[program]
pub mod memecoin {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        msg!("Greetings from: {:?}", ctx.program_id);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize {}
