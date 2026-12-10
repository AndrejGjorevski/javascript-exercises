const permutations = function(arr) {
  if (arr.length === 0) {
    return [[]]
  }

  const resultArr = []

  for (let i = 0; i < arr.length; i++) {
    const current = arr[i];
    const remaining = [...arr.slice(0, i), ...arr.slice(i + 1)];

    for (const perm of permutations(remaining)) {
        resultArr.push([current, ...perm])
    }
  }

  return resultArr;
};
  
// Do not edit below this line
module.exports = permutations;
