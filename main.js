const nema = [2, 4, 9, 10, 45, 67, 8, 90];

let nema1 = []; // juft sonlar
let nema2 = [];  // toq sonlar

for (let i = 0; i < nema.length; i++) {
  if (nema[i] % 2 === 0) {
    nema1.push(nema[i]);
  } else {
    nema2.push(nema[i]);
  }
}

console.log(nema1, "juft sonlar");
console.log(nema2, "toq sonlar");