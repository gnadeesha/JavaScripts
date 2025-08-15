// let x = 5;
// let y = 2;

// let total = x+y;
// console.log("Printing sum " + total);

// let firstName = 'Nadeesha';
// console.log(typeof firstName);

// console.log (typeof 123.22)

// let lastName = new String('Perera');
// console.log(lastName instanceof Number);

// let age = 20;

// if (age > 20) {
//     console.log("You can drive");
// }

// else if (age==20){
//     console.log("you are 20 so can drive");
// }

// else {
//     console.log("You are under age");
// }

// let month = 0;

// switch (month) {
//     case 1:
//         console.log("month is January");
//         break;
//     case 2:
//         console.log("month is February")
//         break;
//     default:
//         console.log("month not valid")

// }


// let i;

// for (i = 1; i < 5; i++) {
//     console.log("value of i is   " + i);

// }


//================================//

// let counter = 11;

// while (counter <=10) {
//     console.log ("Count is :  " +  counter )
//     counter = counter +1;


// }



// do {
// console.log (" New Count is :  " +  counter )
//     counter = counter +1;

// } while (counter <=10)


//if else

// let number = [1,2,3,4,5];
// console.log (number)

// let fruits = ['Apple' , 'Orange', 'Grapes']
// console.log (fruits)

// let cars = new Array ('Toyota','Honda', 'Benz')
// console.log (cars)

// console.log (cars [1]);

// cars[1] = 'BMW';
// console.log (cars [1]);

// console.log (cars)



// let fruits = ['Apple', 'Orange', 'Grapes']
// console.log(fruits)

// let x;
// for (x in fruits) {
//     console.log(fruits[x]);
// }


// for (x of fruits) {
//     console.log(x);
// }




// //Remove last element from the array
// fruits.pop();
// console.log (fruits);

// //Remove first element from the array
// fruits.shift();
// console.log (fruits);

// //Add elementds to the end of array
// fruits.push('Banana', 'Lemon');
// console.log (fruits);

// //Add elementds to the begining of array
// fruits.unshift('Mango');
// console.log (fruits);

// let fruits = ['Apple', 'Orange', 'Grapes'];
// console.log (fruits);

// //Delete the element of index 1
// //Length of the array will not change
// delete fruits[1];
// console.log (fruits);

// //Add an element to index 1
// fruits[1] = 'Banana';
// console.log (fruits);

let fruits = ['Apple', 'Orange', 'Grapes'];
console.log (fruits);

//remove elements from index 1 and 2
fruits.splice(1,2);
console.log (fruits);

//Using splice in another way
//Add 2 element, 0 is numner of elements to remove
//Will add orange and cherry

fruits.splice (2,0, 'Orange', 'Cherry');
console.log (fruits);




//Create a new array with citrus fruits. How ever original array will remain same
//index 2 will not be considered

// let citrusFruits = fruits.slice (0,2);
// console.log (citrusFruits);
// console.log (fruits);

//contaconate few array
// let oddNumbers = [1, 3, 5];
// let evenNumbers = [2,4,6];
// let primeNumbers = [2, 3, 5, 7];

// let Numbers = oddNumbers.concat(evenNumbers,primeNumbers );
// console.log(Numbers);