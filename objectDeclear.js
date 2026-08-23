/**
 *
 * object create different types
 * and structure
 *
 */

// structure-1
const pen = { brand: "econo", price: 10, color: "black" };
console.log(pen);

// structure-2
const pencil = new Object({ wood: "box", key: true });
console.log(pencil);

// structure-3
const rubber = Object.create({ friend: "Girl", status: "unmarried" });
console.log(rubber);

// structure-4

const info = {
  friend: "Girl",
};

const rubberx = Object.create(info);
console.log(rubberx.friend);
