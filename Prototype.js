
let EmpDetails = function (name, age) {
    this.name = name;
    this.age = age;

}

EmpDetails.prototype.GetName = function () {
    return this.name;

}

EmpDetails.prototype.getAge = function () {

    return this.age;
}

let emp1 = new EmpDetails("Peter", 20);
let emp2 = new EmpDetails("Peter", 20);
console.log(emp1.GetName());
console.log(emp2.getAge());