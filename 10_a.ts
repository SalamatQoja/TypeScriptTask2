
class Car {
    public brand: string;
    protected speed: number;
    private engineNumber: string;

    constructor(brand: string, speed: number, engineNumber: string) {
        this.brand = brand;
        this.speed = speed;
        this.engineNumber = engineNumber;
    }

    public drive(): void {
        console.log(`${this.brand} is driving ${this.speed} km/h.`);
    }

    protected boostSpeed(increase: number): void {
        this.speed += increase;
        console.log(`${this.brand} boosted speed to ${this.speed} km/h.`);
    }

    private checkEngine(): void {
        console.log(`Engine number ${this.engineNumber} is checked.`);
    }
}

class SuperCar extends Car {
    constructor(brand: string, speed: number, engineNumber: string) {
        super(brand, speed, engineNumber);
    }

    public useNitro(): void {
        this.boostSpeed(50); 
        console.log(`${this.brand} used nitro!`);
    }
}

const myCar = new SuperCar("Cobalt", 200, "ABC123");
myCar.drive();
myCar.useNitro(); 
