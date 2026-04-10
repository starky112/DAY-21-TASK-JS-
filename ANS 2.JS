//Use filter to get even numbers from an array.

let arr = [1, 2, 3, 4, 5, 6];
let evenNumbers = arr.filter(function (num) {
    return num % 2 === 0;
});
console.log("Original array:", arr);
console.log("Even numbers:", evenNumbers);