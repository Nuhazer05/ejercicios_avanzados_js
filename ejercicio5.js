function rollDice(caras) {
  return Math.floor(Math.random() * caras) + 1;
}

// 🔹 Ejemplos de uso:
console.log("Dado de 6 caras:", rollDice(6));  
console.log("Dado de 10 caras:", rollDice(10)); 
console.log("Dado de 20 caras:", rollDice(20)); 
