
// Task 1: Adding and removing elements
let fruits = ["apple", "banana", "cherry"];

fruits.push("orange");
fruits.shift();
fruits.unshift("grape");

console.log(fruits);
//OUTPUT: [ 'grape', 'banana', 'cherry', 'orange' ] CORRECT

//Task 2: Query and Access
let colors = ["red", "blue", "green", "blue", "yellow"];
console.log(colors.includes("blue"));

console.log(colors.indexOf("blue"));

console.log(colors.lastIndexOf("blue"));

//[true, 1, 3]

/* OUTPUT: CORRECT
true
1
3
*/

//Task 3: Combining Arrays
let teamA = ["Alice", "Bob"];
let teamB = ["Charlie", "Diana"];

let allTeams = teamA.concat(teamB);
allTeams.push("Eve");
console.log(allTeams);
//OUTPUT:[ 'Alice', 'Bob', 'Charlie', 'Diana', 'Eve' ] CORRECT

//Task 4: Extracting and Splicing
let numbers = [10, 20, 30, 40, 50];
let middleNumbers = numbers.slice(1,3);
numbers.splice(3,2,"60","70");//10 = 0, 20 = 1, 30 = 2, 40 = 3, 50 = 4 and we want to replace 2 last elements

console.log(numbers);
//OUTPUT: [ 10, 20, 30, '60', '70' ] CORRECT

console.log(middleNumbers);
//OUTPUT: [ 20, 30 ] CORRECT

//Task 5: Sorting and Reversing
let scores = [85, 70, 95, 60, 75];
scores.sort((a,b) => a-b);
scores.reverse();

console.log(scores);
//OUTPUT: [ 95, 85, 75, 70, 60 ] CORRECT

