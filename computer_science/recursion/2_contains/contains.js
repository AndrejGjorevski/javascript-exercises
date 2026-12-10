const contains = function(obj, val) {
  const values = Object.values(obj)

  if (values.includes(val)) {
    return true
  }
  
  const nestedObjects = values.filter(
    (value) => typeof value === "object" && value !== null
  )

  return nestedObjects.some((nestedObjects) =>
    contains(nestedObjects, val)
  )
};
  
// Do not edit below this line
module.exports = contains;
