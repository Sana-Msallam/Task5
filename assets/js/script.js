// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"

function reverseString(str){
 let reverse=" ";
for(let i=str.length-1;i>=0;i--){
    reverse=reverse +str[i];
}
return reverse;
}
let input ="javascript";
let output=reverseString(input);
console.log(`Input: "${input}", Output: "${output}"`);



















// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

function isPalindrome(str){
    for(let i=0;i<str.length / 2;i++){
        let charFromEnd=str.length -1 -i;
        if(str[i]!==str[charFromEnd]){
        return false;
        }
    }
    return true;
}
let input1 = "madam";
let output1 = isPalindrome(input1);
console.log(`Input: "${input1}", Output: ${output1}`); 


let input2 = "hello";
let output2 = isPalindrome(input2);
console.log(`Input: "${input2}", Output: ${output2}`); 


















// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9
function findMax(arr){
    let max=arr[0];
for(let i=1;i<arr.length;i++){
    if(arr[i]>max){
        max=arr[i];
    }
}
return max;
}
let arr= [1, 5, 3, 9, 2];
let theMax= findMax(arr);
console.log(`Input: [${arr}], Output: ${theMax}`); 



















// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120
function factorialCalculation(num){
    let factorial=1;
    for(let i=1;i<=num;i++){
    factorial=factorial*i;
}
return factorial;
}
let num = 5;
let factorial = factorialCalculation(num);
console.log(`Input: ${num}, Output: ${factorial}`); 




















// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)
function isPrime(num){
    for(let i=2;i<num /2 ;i++)
    {
        if(num%i==0){
            return false;
        }
    }
    return true
}
let num1 = 7;
let  prime = isPrime(input1);
console.log(`Input: ${num1}, Output: ${prime}`); 

let num2= 10;
let prime1 = isPrime(num2);
console.log(`Input: ${num2}, Output: ${prime1}`);
















// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]
// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements.

function removeDuplicates(arr) {
    let uniqueArray = [];
    
    for (let i = 0; i < arr.length; i++) {
        
        let j;
        for (j = 0; j < uniqueArray.length; j++) {
            if (arr[i] == uniqueArray[j]) {
                break; 
            }
        }
        if (j == uniqueArray.length) {
            uniqueArray[uniqueArray.length] = arr[i]; 
        }
    }
    
    return uniqueArray;
}
let arr1 = [1, 2, 2, 3, 4, 4, 5];
let arr2 = removeDuplicates(arr1);
console.log(`Input: [${arr1}], Output: [${arr2}]`); 





















// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55




















// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"

// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

function capitalizeWords(sentence) {
    let wordsArray = sentence.split(" ");
    let capitalizedWords = [];
    
    for (let i = 0; i < wordsArray.length; i++) {
        let currentWord = wordsArray[i];
        

        let firstLetter = currentWord[0].toUpperCase();
        
        let restOfWord = "";
        for (let j = 1; j < currentWord.length; j++) {
            restOfWord = restOfWord + currentWord[j]; 
        }
        let newWord = firstLetter + restOfWord;
        capitalizedWords[capitalizedWords.length] = newWord;
    }
    return capitalizedWords.join(" ");
}

let sentence1 = "hello world from javascript";
let sentence2 = capitalizeWords(sentence1);
console.log(`Input: "${sentence1}", Output: "${sentence2}"`); 


















// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

function checkAnagram(str1, str2) {
    if (str1.length !== str2.length) {
        return false;
    }
    let charCount1 = {};
    let charCount2 = {};

    for (let i = 0; i < str1.length; i++) {
        let char1 = str1[i];
        let char2 = str2[i];
        
        if (charCount1[char1]) {
            charCount1[char1] = charCount1[char1] + 1;
        } else {
            charCount1[char1] = 1;
        }
        if (charCount2[char2]) {
            charCount2[char2] = charCount2[char2] + 1;
        } else {
            charCount2[char2] = 1;
        }
    }
    for (let key in charCount1) {
        if (charCount1[key] !== charCount2[key]) {
            return false;
        }
    }
    return true;
}
let str1 = "listen";
let str2 = "silent";
let result = checkAnagram(str1, str2);
console.log(`Input: "${str1}", "${str2}", Output: ${result}`); 

let str3 = "hello";
let str4 = "world";
let result1 = checkAnagram(str3, str4);
console.log(`Input: "${str3}", "${str4}", Output: ${result1}`); 





















// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]
function chunkArray(arr, size) {
    let chunkedArray = [];
    for (let i = 0; i < arr.length; i = i + size) {
        let chunk = [];
        for (let j = i; j < i + size && j < arr.length; j++) {
        
            chunk[chunk.length] = arr[j];
        }
        chunkedArray[chunkedArray.length] = chunk;
    }
    return chunkedArray;
}
let arry = [1, 2, 3, 4, 5, 6, 7];
let size1 = 3;
let arrResult = chunkArray(arry, size1);
console.log(`Input: [${arry}], Size: ${size1}, Output: ${JSON.stringify(arrResult)}`); 

















// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]
function findTwoSum(arr, target) {
    for (let i = 0; i < arr.length - 1; i++) {
        
        let firstNumber = arr[i];
        for (let j = i + 1; j < arr.length; j++) {
            
            let secondNumber = arr[j];
            if (firstNumber + secondNumber == target) {
                return [firstNumber, secondNumber];
            }
        }
    }
    return [];
}
let input1_arr = [10, 5, 2, 7, 8, 3];
let input1_target = 10;
let res = findTwoSum(input1_arr, input1_target);
console.log(`Input: [${input1_arr}], Target: ${input1_target}, Output: [${res}]`); 




















// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]




















// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]


function findIntersection(arr1, arr2) {
    let intersection = [];
    for (let i = 0; i < arr1.length; i++) {
     
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] == arr2[j]) {
                intersection[intersection.length] = arr2[j];
                break; 
            }
        }
    }
    return intersection;
}

let a1= [1, 2, 3, 4];
let a2 = [3, 4, 5, 6];
let arrResult1 = findIntersection(a1, a2);
console.log(`Input: [${a1}], [${a2}], Output: [${arrResult1}]`); 

















// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }




















// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]




















// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"




















// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'




















// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)




















// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)



















// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

