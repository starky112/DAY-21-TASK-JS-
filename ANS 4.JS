//Find the first number greater than 10.

let arr = [5, 8, 12, 3, 20];
let result = arr.find(function(num) {
    return num > 10;
});
console.log("First number greater than 10:", result);