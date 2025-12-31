var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// 0. Создать интерфейс Shape с методами calculateArea (возвращает число) и calculatePerimeter (возвращает число)
// я
var Car = /** @class */ (function () {
    function Car(brand, speed, engineNumber) {
        this.brand = brand;
        this.speed = speed;
        this.engineNumber = engineNumber;
    }
    Car.prototype.drive = function () {
        console.log("".concat(this.brand, " is driving ").concat(this.speed, " km/h."));
    };
    Car.prototype.boostSpeed = function (increase) {
        this.speed += increase;
        console.log("".concat(this.brand, " boosted speed to ").concat(this.speed, " km/h."));
    };
    Car.prototype.checkEngine = function () {
        console.log("Engine number ".concat(this.engineNumber, " is checked."));
    };
    return Car;
}());
var SuperCar = /** @class */ (function (_super) {
    __extends(SuperCar, _super);
    function SuperCar(brand, speed, engineNumber) {
        return _super.call(this, brand, speed, engineNumber) || this;
    }
    SuperCar.prototype.useNitro = function () {
        this.boostSpeed(50); // Доступ к protected-методу
        console.log("".concat(this.brand, " used nitro!"));
    };
    return SuperCar;
}(Car));
var myCar = new SuperCar("Cobalt", 200, "ABC123");
myCar.drive();
myCar.useNitro();
