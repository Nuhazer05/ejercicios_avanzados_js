function swap(array, index1, index2) {
  // Guardamos el valor temporalmente
  const temp = array[index1];
  // Intercambiamos
  array[index1] = array[index2];
  array[index2] = temp;

  return array;
}

const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

// 🔹 Ejemplos de uso:
console.log(swap([...fantasticFour], 0, 1)); 
// 👉 ["Mr. Fantástico", "La antorcha humana", "La mujer invisible", "La cosa"]

console.log(swap([...fantasticFour], 2, 3)); 
// 👉 ["La antorcha humana", "Mr. Fantástico", "La cosa", "La mujer invisible"]
