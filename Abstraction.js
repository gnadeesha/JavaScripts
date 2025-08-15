function Employee(name, age, baseSalary) {
    this.name = name;
    this.age = age;
    this.baseSalary = baseSalary;
    let monthlyBonus = 1000;

    let CalFinalSalary = function () {
        let finalSalary = baseSalary + monthlyBonus;
        console.log ('Final Salary is: ' + finalSalary );

    }

    this.EmpDetails = function () {
        console.log('Name: ' + this.name + '   Age: ' + this.age)
        CalFinalSalary ();

    }

}

let emp1 = new Employee('John', 30, 10000);
emp1.EmpDetails();
