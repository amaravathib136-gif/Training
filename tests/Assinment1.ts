const arr = [2, 3, 4, 5, 6, 7];
const target = 7;

const seen = new Set();

for (let num of arr) {
  let complement = target - num;

  if (seen.has(complement)) {
    console.log(`(${complement}, ${num})`);
  }

  seen.add(num);
}