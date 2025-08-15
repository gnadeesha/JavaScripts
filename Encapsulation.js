class Employee {
    setDetails(name, id, phoneNo) {
        this.name = name;
        this.id = id;
        this.phoneNo = phoneNo;
    }
        methodName() {

            return this.name;
        }

         methodid() {

            return this.id;
        }
        methodphoneNo(){

            return this.phoneNo;
        }

    }

let emp1 = new Employee();
emp1.setDetails("Peter", 1001, '0771212345')
console.log (emp1.methodName());
console.log (emp1.methodid());
console.log (emp1.methodphoneNo());

