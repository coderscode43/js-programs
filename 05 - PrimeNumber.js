// Write a Program to check if a number is prime or not?

// A number that can be divided exactly only by itself and 1 is a prime number, for example 7, 17 and 41.

// The isPrime() function checks if a number num is prime. It returns false for numbers less than or equal to 1. It loops starts from 2 to num - 1, checking if num is divisible by any number in that range. If it is, it returns false otherwise, it returns true.

// function isPrime(num) {
//   if (num <= 1) {
//     console.log(false);
//   }
//   for (let i = 2; num; i++) {
//     if (num % i === 0) {
//       console.log(true);
//     }
//   }
// }

// isPrime(7);

// // Define a function named test_prime that checks whether a given number n is a prime number
// function isPrime(num) {
//   // Check if the number is equal to 1, which is not a prime number
//   if (num === 1) {
//     return false;
//   }
//   // Check if the number is equal to 2, which is a prime number
//   else if (n === 2) {
//     return true;
//   } else {
//     // Iterate from 2 to n-1 to check for factors of n
//     for (var x = 2; x < n; x++) {
//       // If n is divisible by x without a remainder, it is not a prime number
//       if (n % x === 0) {
//         return false;
//       }
//     }
//     // If no factors are found, the number is a prime number
//     return true;
//   }
// }

// // Log the result of calling test_prime with the input number 37 to the console
// console.log(isPrime(27));

// Function to check if a number is prime
function isPrime(num) {
  // Edge case: numbers less than 2 are not prime
  if (num <= 1) {
    return false;
  }

  // Check divisibility from 2 to the square root of num
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false; // num is divisible by i, so it's not prime
    }
  }

  return true; // num is prime
}

// Example usage:
const number = 14; // You can change this to any number you want to check

if (isPrime(number)) {
  console.log(number + " is a prime number.");
} else {
  console.log(number + " is not a prime number.");
}
