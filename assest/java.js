

// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"


function reverse(word){
    let word_reversed="";
    for(let i=word.length-1;i>=0;i--){
        word_reversed+=word[i];
    }
    return word_reversed;
}
console.log(reverse("javascript"));

// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

function Palindrome(word){
    for(let i=0;i<=word.length/2;i++){
        if(word[i]!==word[word.length-1-i]){
            return false;
        }
        return true;
    }
}
console.log(Palindrome("madam"));
console.log(Palindrome("hello"));


// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9
num=[1,5,3,9,2];
function maximum(num){
    let max=num[0];
    for(let i=0;i<4;i++){
        if(num[i+1]>max){
            max=num[i+1];
        }
    }
    return max;
}
console.log(maximum(num));


// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120

function Factorial(num){
    let result=1;
    for(let i=num;i>0;i--){
        result=result*i;
    }
    return result;
}
console.log(Factorial(5));

// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)

function prime(num){
    if(num %2 !=0){
        return true;
    }
    else{
        return`false because it's divisible by 2`
    }
}
console.log(prime(10));
console.log(prime(2));
console.log(prime(3));



// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]
let nums= [1, 2, 2, 3, 4, 4, 5]
let newNum=[];
function remove(nums){
    newNum[0]=nums[0];
    let j=1;
    for(let i=1;i<nums.length;i++){
        if(nums[i]!=nums[i-1]){
            {
                newNum[j]=nums[i];
                j++;
            }
        }
    }
    return newNum;
}
console.log(nums);
console.log(remove(nums));

// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55
let number=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,
    31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,56,57,58,59,60,
    61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,
    91,92,93,94,95,96,97,98,99,100]

function missing(number){
    for(let i=1;i<number.length;i++){
        if(number[i]!=number[i-1]+1){
            return number[i-1]+1;
            }
    }
    }
console.log(missing(number));





// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"
let text="hello world from javascript";
function Words(text) {
    let index = 0;
    let newText = '';
    let space = true;

    let smallLetters = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z'];
    let bigLetters   = ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'];

    while (index < text.length) {
        let ch = text[index];
        if (ch === ' ') {
            newText += ch;
            space = true;
        } else {
            if (space) {
                let foundch = -1;
                for (let i = 0; i < smallLetters.length; i++) {
                    if (smallLetters[i] === ch) {
                        foundch = i;
                        break;
                    }
                }
                if (foundch !== -1) {
                    ch = bigLetters[foundch];
                }
                space = false;
            }
            newText += ch;
        }

        index++;
    }

    return newText;
}
console.log(Words(text));


// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).
// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

let world1="listen";
let world2="silent";
function check(word1, word2) {
    if (word1.length !== word2.length) {
        return false;
    }
    let counts = {};
    for (let i = 0; i < word1.length; i++) {
        let char = word1[i];
        if (counts[char] === undefined) {
            counts[char] = 1;
        } else {
            counts[char]++;
        }
    }
    for (let i = 0; i < word2.length; i++) {
        let char = word2[i];
        if (counts[char] === undefined) {
            return false;
        } else {
            counts[char]--;
            if (counts[char] < 0) {
                return false;
            }
        }
    }
    return true;
}

console.log(check(world1,world2));
console.log(check("hello", "world"));   


// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]

let array=[1, 2, 3, 4, 5, 6, 7];
let size=3;
let result=[];
function Chunk(array,size){
    let count=Math.ceil(array.length/size);
    for(let i=0;i<count;i++){
        let array1=[];
    for(let j=0;j<size;j++){
        let index=i*size +j;
        if(index < array.length){
            array1[j]=array[index];
            }
        }
    result[i]=array1;
    }
    return result;
}
console.log(Chunk(array,size));


// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]
let array2=[10, 5, 2, 7, 8, 3];
let target=10;
let result2=[];
function Target(array2,target){
    for(let i=0;i<array2.length;i++){
        let f_num=array2[i];
        for(let j=i+1;j<array2.length;j++){
            if(array2[i]+array2[j]==target){
                return[array2[i],array2[j]];
            }
        }
    }
    {return null;}
}
console.log(Target(array2,target));



// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]
let array3=[1, 2, 3, 4, 5];
let n=2;
function rotate(array3,n){
    for(let i=0;i<n;i++){
        let f_num=array3[0];
        for(let j=0;j<array3.length-1;j++){
            array3[j]=array3[j+1];
        }
        array3[array3.length - 1]=f_num;
    }
    return array3;
}
console.log(rotate(array3,n));



// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]

let fist_arr=[1, 2, 3, 4];
let second_arr=[3, 4, 5, 6];
let result_arr=[];
let k=0;
function intersection(fist_arr,second_arr){
    for(let i=0;i<fist_arr.length;i++){
        for(let j=0;j<second_arr.length;j++){
            if(fist_arr[i]==second_arr[j]){
                result_arr[k]=fist_arr[i];
                k++;
            }
        }
    }
    return result_arr;
}
console.log(intersection(fist_arr,second_arr));

// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }

let world="hello";
let count=[];
function countCharacter(world){
    for(let i=0;i<world.length;i++){
        let f_char=world[i];
        if(count[f_char]){
            count[f_char]++;
        }
        else{
            count[f_char]=1;
        }
        }
    return count;
}
console.log(countCharacter(world));




// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]


let arrr=[1, [2, 3], [4, [5, 6]]];
function flatten(arrr){
    let result=[];
    let h=0;
    for(let i=0;i<arrr.length;i++){
        let ele=arrr[i];
        if(typeof ele ==="object" && ele.length!=undefined){
            let newEle=flatten(ele);
            for(let j=0;j<newEle.length;j++){
                result[h]=newEle[j];
                h++;
            }
        }else{
            result[h]=ele;
            h++;
        }
    }
    return result;
}
console.log(flatten(arrr));



// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"

let sentence="The quick brown fox jumped over the lazy dog";
function longest(sentence){
    let long_world="";
    let world="";
    for(let i=0;i<sentence.length;i++){
        let char_world=sentence[i];
        if(char_world!=" "){
            world+=char_world;
        }else{
            if(world.length>long_world.length){
                long_world=world;
            }
            world= "";
        }
    }
        if(world.length>long_world.length){
        long_world=world;
        }
    return long_world;
}
console.log(longest(sentence));



// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'
let arr1=[1, 2, 3, 2, 2, 4, 5, 2];
function mostFrequent(arr1) {
    let mostElement = arr1[0];
    let maxCount = 0;

    for (let i = 0; i < arr1.length; i++) {
        let count = 0;
        for (let j = 0; j < arr1.length; j++) {
            if (arr1[i] === arr1[j]) {
                count++;
            }
        }
        if (count > maxCount) {
            maxCount = count;
            mostElement = arr1[i];
        }
    }

    return mostElement;
}
console.log(mostFrequent(arr1));
console.log(mostFrequent(['a', 'b', 'c', 'a', 'b', 'a']));





// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)

let ob=[{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }];
function sort(ob){
    for(let i=0;i<ob.length;i++){
        for(let j=0;j<ob.length-1-i;j++){
            if(ob[j].age>ob[j+1].age){
                let sorted=ob[j];
                ob[j]=ob[j+1];
                ob[j+1]=sorted;
            }
        }
    }
    return ob;
}
    let sorted=sort(ob);
    let result_ob=" ";
    for(let k=0;k<sorted.length;k++){
        result_ob +=`[ {name : "${sorted[k].name}" , age: ${sorted[k].age}}]`;
    }
    console.log(result_ob);


    
// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)
let str="swiss";
function firstNonRepeatingChar(str) {
    for (let i = 0; i < str.length; i++) {
        let count = 0;
        for (let j = 0; j < str.length; j++) {
            if (str[i] === str[j]) {
                count++;
            }
        }
        if (count === 1) {
            return str[i];
        }
    }
        return null; 
}

console.log(firstNonRepeatingChar(str));
console.log(firstNonRepeatingChar("aabbcc"));



// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

let first_array=[1, 2, 3];
let second_array=[3, 4, 5];


function  difference(first_array,second_array){
    let index= 0;
    let result_array=[];
    for(let i=0;i<first_array.length;i++){
        let elementIsFound=false;
        for(let j=0;j<second_array.length;j++){
            if(first_array[i] == second_array[j]){
                elementIsFound=true;
                break;
            }
        }
        
        if(!elementIsFound){
            result_array[index]=first_array[i];
            index++;
        }
    }

    for(let i=0;i<second_array.length;i++){
        let elementIsFound=false;
        for(let j=0;j<first_array.length;j++){
            if(second_array[i]==first_array[j]){
                elementIsFound=true;
                break;
            }
        }
        
        if(!elementIsFound){
            result_array[index]=second_array[i];
            index++;
        }
    }
    return result_array;
}
console.log(difference(first_array,second_array));

