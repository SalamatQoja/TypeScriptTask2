// 1. Наследование с protected полем
// Создайте класс Animal с protected полем name. Унаследуйте Dog и Cat, задавая name в конструкторе.
 
class Animal {
    protected name: string;

    constructor(name: string) {
        this.name = name;
    }
}

class Dog extends Animal {
    constructor(name: string){
        super(name); 
    }

    public getName(): string {
        return this.name;
    }
}

class Cat extends Animal {
    constructor(name: string){
        super(name); 
    }

    public getName(): string{
        return this.name;
    }
}

let sam = new Dog('Reks');
console.log(sam.getName());

let Cats = new Cat("Bagira");
console.log(Cats.getName());