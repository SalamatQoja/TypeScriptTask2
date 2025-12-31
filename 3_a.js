// 3. Интерфейс + protected поле в классе
// Создайте интерфейс Movable с методом move(). Реализуйте его в классе Vehicle, где protected поле speed увеличивается при вызове move().
var Vehicle = /** @class */ (function () {
    function Vehicle(speed) {
        this.speed = speed;
    }
    Vehicle.prototype.move = function (important) {
        this.speed += important;
        return this.speed;
    };
    return Vehicle;
}());
var result = new Vehicle(100);
console.log(result.move(20));
