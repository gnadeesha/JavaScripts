class Car {

    setDetails(name) {
        this.name = name;

    }

    topSpeed() {
        console.log("Top Speped of " + this.name + " is 200");

    }

    StopEngine() {

        console.log("Engine stopps when " + this.name + " heats");

    }

}

class Toyota extends Car {
    lowestSpeed() {
        console.log("Lowest speed of " + this.name + " is 100");

    }

}

let obj = new Toyota();
obj.setDetails("Axio");
obj.lowestSpeed();
obj.topSpeed();
obj.StopEngine();

