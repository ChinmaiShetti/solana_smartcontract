

use anchor_lang::prelude::*;

declare_id!("EHhHoX5DhPtjpyWGHjEBvivWRKyxfVQkTbfrDvXxxrV2");


#[program]
pub mod testp {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        let counter = &mut ctx.accounts.counter;
        counter.count = 0;
        counter.authority = ctx.accounts.user.key();
        Ok(())
    }

    pub fn increment(ctx: Context<Increment>) -> Result<()> {
    let counter = &mut ctx.accounts.counter;

    require!(
        counter.authority == ctx.accounts.user.key(),
        CustomError::Unauthorized
    );

    counter.count += 1;
    
    Ok(())
    }

}

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(init, payer = user, space = 8 + 8)]
    pub counter: Account<'info, Counter>,

    #[account(mut)]
    pub user: Signer<'info>,

    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct Increment<'info> {
    #[account(mut)]
    pub counter: Account<'info, Counter>,
    pub user: Signer<'info>,
}


#[account]
pub struct Counter {
    pub authority: Pubkey,
    pub count: u64,
}


#[error_code]
pub enum CustomError {
    #[msg("You are not authorized to perform this action")]
    Unauthorized,
}
