const isObject = (value) => typeof value === "object" && value !== null

const totalIntegers = function (obj) {
  let count = 0;

  if (!isObject(obj)) {
    return;
  }

  const values = Object.values(obj);

  for (const el of values) {
    if (Number.isInteger(el)) {
        count++
    } else if (isObject(el)) {
        count += totalIntegers(el)
    }
  }

  return count;

};
  
// Do not edit below this line
module.exports = totalIntegers;
