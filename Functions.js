
// class Employee {

//     setDetails(name, id) {
//         this.name = name;              
//         //this.name is a class attribute
//         //Value of this.name will be similar to what ever passed in the function argument
//         this.id = id;

//     }
// }

// let emp1 = new Employee();        
// //Out side the class we create an object of the class Employee
// //Using the object we can access to attributes and methods

// emp1.setDetails("John", 1001)     
// //Pass the arguments to the method using the object

// console.log(emp1.name);     
// //emp1.name  will refer to this.name inthe class and this.name has the value John
// console.log(emp1.id);


class Employee {

    constructor(name, id) {

        this.name = name;
        this.id = id;
    }
}

let emp1 = new Employee("John", 1001);
let emp2 = new Employee("Peter", 1002);

console.log(emp1.name);
console.log(emp1.id);


console.log(emp2.name);
console.log(emp2.id);