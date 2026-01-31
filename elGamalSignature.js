const { modPow, gcd, modInverse, mod } = require("./utils")

function generateElGamalKeys(p, g, x) {
	const y = modPow(g, x, p)
	return {
		publicKey: { p, g, y },
		privateKey: { p, g, x }, // x is secret
	}
}

// 2. Signing
function signElGamal(m, privateKey) {
	const { p, g, x } = privateKey
	const pMinus1 = p - 1n

	// Random k such that gcd(k, p-1) = 1
	let k = 3n
	while (gcd(k, pMinus1) !== 1n) {
		k += 2n
	}

	// r = g^k mod p
	const r = modPow(g, k, p)

	// s = k^-1 * (m - x*r) mod (p-1)
	const kInv = modInverse(k, pMinus1)
	const s = mod(kInv * (m - x * r), pMinus1)

	return { r, s }
}

function verifyElGamal(m, signature, publicKey) {
	const { r, s } = signature
	const { p, g, y } = publicKey

	if (r <= 0n || r >= p) return false

	//g^m ≡ y^r * r^s (mod p)
	const lhs = modPow(g, m, p)
	const rhs = mod(modPow(y, r, p) * modPow(r, s, p), p)

	return lhs === rhs
}

const p = 467n
const g = 2n
const x = 127n // Secret key

const keys = generateElGamalKeys(p, g, x)
const message = 100n

const signature = signElGamal(message, keys.privateKey)
console.log("ElGamal Signature:", signature)

const isCorrect = verifyElGamal(message, signature, keys.publicKey)
console.log("ElGamal Valid:", isCorrect)
