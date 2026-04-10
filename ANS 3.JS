//Use reduce to find the sum of an array.

let arr = [1, 2, 3, 4, 5];
let sum = arr.reduce(function(total, num) {
    return total + num;
});
console.log("Sum:", sum);