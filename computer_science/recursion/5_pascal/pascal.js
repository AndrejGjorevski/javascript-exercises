const pascal = function(n) {
  if (n === 1) {
    return [1];
  }

  const prevRow = pascal(n - 1)
  const prevRowWithZeroes = [0, ...prevRow, 0]
  const newRow = []

  for (let i = 0; i < prevRowWithZeroes.length - 1; i++) {
    const sum = prevRowWithZeroes[i] + prevRowWithZeroes[i + 1];
    newRow.push(sum);
  }

  return newRow;

};
  
// Do not edit below this line
module.exports = pascal;
