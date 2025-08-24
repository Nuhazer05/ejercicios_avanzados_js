// 4.1

function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i;
    }
  }
  return -1;
}

const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

console.log(findArrayIndex(mainCharacters, "Leia")); // 👉 1
console.log(findArrayIndex(mainCharacters, "Han Solo")); // 👉 2
console.log(findArrayIndex(mainCharacters, "Yoda")); // 👉 -1 (no existe)

// 4.2

function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i;
    }
  }
  return -1;
}

function removeItem(array, text) {
  const index = findArrayIndex(array, text);
  if (index !== -1) {
    array.splice(index, 1);
  }
  return array;
}

console.log(removeItem([...mainCharacters], "Leia"));
// 👉 ["Luke", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"]

console.log(removeItem([...mainCharacters], "Han Solo"));
// 👉 ["Luke", "Leia", "Chewbacca", "Rey", "Anakin", "Obi-Wan"]

console.log(removeItem([...mainCharacters], "Yoda"));
// 👉 ["Luke", "Leia", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"]
