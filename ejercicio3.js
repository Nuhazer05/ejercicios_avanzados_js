const users = [
  {
    name: "Alberto",
    favoritesSounds: {
      waves: { format: "mp3", volume: 50 },
      rain: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Antonio",
    favoritesSounds: {
      waves: { format: "mp3", volume: 30 },
      shower: { format: "ogg", volume: 55 },
      train: { format: "mp3", volume: 60 },
    },
  },
  {
    name: "Santiago",
    favoritesSounds: {
      shower: { format: "mp3", volume: 50 },
      train: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Laura",
    favoritesSounds: {
      waves: { format: "mp3", volume: 67 },
      wind: { format: "ogg", volume: 35 },
      firecamp: { format: "mp3", volume: 60 },
    },
  },
];

const soundCounter = {}; // Objeto donde guardaremos el conteo

for (const user of users) {
  for (const sound in user.favoritesSounds) {
    // Si no existe el sonido en el contador, lo inicializamos en 1
    if (!soundCounter[sound]) {
      soundCounter[sound] = 1;
    } else {
      // Si ya existe, sumamos 1
      soundCounter[sound]++;
    }
  }
}

console.log("Veces que aparece cada sonido como favorito:");
console.log(soundCounter);
