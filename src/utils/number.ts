// Safe bigint modulo (always 0..modulus-1)
export const safeMod = (dividend: bigint, modulus: bigint) => {
  const remainder = dividend % modulus;
  return remainder >= 0n ? remainder : remainder + modulus; // force into [0, m)
};
