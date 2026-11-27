let compra = 80;
let clienteVIP = true;

let freteGratis = compra >= 100 || clienteVIP;

console.log("Frete grátis?", freteGratis);
console.log("Vai pagar frete?", !freteGratis);
