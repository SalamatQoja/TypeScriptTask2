// 4. Protected метод и доступ в подклассе
// Создайте класс Person с protected методом displayInfo(). Унаследуйте Employee и вызовите этот метод внутри него

class Person {
    protected name: string;

    constructor(name: string){
        this.name = name;
    }

    protected displayInfo():string{
        return `Name: ${this.name}`;
    }
}

class Employee extends Person{
    constructor(name: string) {
        super(name);
    }

    public showInfo():string{
        return this.displayInfo();
    }
}

let resulta = new Employee('TED Staudy')
console.log(resulta.showInfo());