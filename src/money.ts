/** Round a money amount to 2 decimals (all prices and totals use this). */
export function round2(amount: number): number {
  return Math.round(amount * 100) / 100;
}
