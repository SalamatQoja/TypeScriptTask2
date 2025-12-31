// 3. Интерфейс + protected поле в классе
// Создайте интерфейс Movable с методом move(). Реализуйте его в классе Vehicle, где protected поле speed увеличивается при вызове move().

interface Movable {
    move(important: number): number;
}

class Vehicle implements Movable {
    protected speed: number;

    constructor(speed: number) {
        this.speed = speed;
    }

    move(important: number): number {
        this.speed += important;
        return this.speed;
    }
}

let result = new Vehicle(100);
console.log(result.move(20));