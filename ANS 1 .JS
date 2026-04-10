//Use map to double all numbers in an array.

let arr = [1, 2, 3, 4, 5];
let doubled = arr.map(function(num) {
    return num * 2;
});
console.log("Original array:", arr);
console.log("Doubled array:", doubled);