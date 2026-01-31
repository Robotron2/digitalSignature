// utils.js
const mod = (n, m) => ((n % m) + m) % m;

const gcd = (a, b) => (b === 0n ? a : gcd(b, a % b));

const modInverse = (a, m) => {
  let [m0, y, x] = [m, 0n, 1n];
  if (m === 1n) return 0n;
  while (a > 1n) {
    if (m === 0n) return null;
    const q = a / m;
    [a, m] = [m, a % m];
    [x, y] = [y, x - q * y];
  }
  return x < 0n ? x + m0 : x;
};

const modPow = (base, exp, m) => {
  let res = 1n;
  base %= m;
  while (exp > 0n) {
    if (exp % 2n === 1n) res = (res * base) % m;
    base = (base * base) % m;
    exp /= 2n;
  }
  return res;
};

module.exports = { mod, gcd, modInverse, modPow };
