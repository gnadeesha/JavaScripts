
class Animal {
    constructor(name) {
        this.name = name;
    }

    eats() {
        console.log(this.name + ' eats food');
    }
}

class Donkey extends Animal {
    eats() {
        super.eats();
        console.log(this.name + ' eats grass');

    }
}

let donkey1 = new Donkey('Dolly');
donkey1.eats();