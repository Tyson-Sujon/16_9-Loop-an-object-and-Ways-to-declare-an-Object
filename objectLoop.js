/**
 * (for...of) use hoi array looping er jonno
 * (for...in) use hoi object looping er jonno
 *
 */

const mobile = {
  brand: "samsung",
  color: "black",
  price: 35000,
  camera: "32mp",
};
console.log(mobile);

for (const key in mobile) {
  console.log(key);
}

//convert it to array
const keys = Object.keys(mobile);
console.log(keys);

for (const key of keys) {
  console.log(key, ":", mobile[key]);
}

/**
 * console.log(Array.isArray(mobile["key"]));
 * ai code dea array chack kore
 *
 */
