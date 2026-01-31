// rsaSignature.js
const { modPow } = require("./utils")

// Signs a message (hash) using the Private Key (d, N)
// Signature S = m^d (mod N)
function signRSA(m, privateKey) {
	const { d, N } = privateKey
	return modPow(m, d, N)
}

//Verifies a signature using the Public Key (e, N)
// Valid if: S^e ≡ m (mod N)
function verifyRSA(m, signature, publicKey) {
	const { e, N } = publicKey
	const computedM = modPow(signature, e, N)
	return computedM === m
}

const pubKey = { e: 17n, N: 3233n }
const privKey = { d: 2753n, N: 3233n }
const msg = 65n

const sig = signRSA(msg, privKey)
console.log(`RSA Signature: ${sig}`)

const isValid = verifyRSA(msg, sig, pubKey)
console.log(`RSA Valid: ${isValid}`)

//N = modulus - product of two large secret prime numbers, p & q
// d = private exponent - secret key calculated using modular inverse
//      d x e === 1 (mod(p-1)(q-1))
