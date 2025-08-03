
const p = 3;
const q = 11;


const n = p * q; 
const phi = (p - 1) * (q - 1); 


const e = 3; 


function modInverse(e, phi) {
  for (let d = 1; d < phi; d++) {
    if ((e * d) % phi === 1) return d;
  }
}
const d = modInverse(e, phi); 

function encrypt(msg, e, n) {
  return Math.pow(msg, e) % n;
}

function decrypt(cipher, d, n) {
  return Math.pow(cipher, d) % n;
}


const message = 7;
const encrypted = encrypt(message, e, n);
const decrypted = decrypt(encrypted, d, n);

console.log("Public key (e, n):", e, n);
console.log("Private key (d, n):", d, n);
console.log("Original message:", message);
console.log("Encrypted:", encrypted);
console.log("Decrypted:", decrypted);
