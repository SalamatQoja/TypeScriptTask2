// 5. Интерфейс с protected методом через класс
// Создайте интерфейс Drawable. Реализуйте его в абстрактном классе Shape, добавив protected метод drawShape(). Унаследуйте Circle и Rectangle, вызывая drawShape().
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
var Shape = /** @class */ (function () {
    function Shape(value) {
        this.value = value;
    }
    Shape.prototype.draw = function () {
        this.drawShape();
    };
    return Shape;
}());
var Circle = /** @class */ (function (_super) {
    __extends(Circle, _super);
    function Circle(value) {
        return _super.call(this, value) || this;
    }
    Circle.prototype.drawShape = function () {
        console.log("Risuem krug s raduisom ".concat(this.value));
    };
    return Circle;
}(Shape));
var Rectangle = /** @class */ (function (_super) {
    __extends(Rectangle, _super);
    function Rectangle(value) {
        return _super.call(this, value) || this;
    }
    Rectangle.prototype.drawShape = function () {
        console.log("Risuem pryamougolnik storoni ".concat(this.value));
    };
    return Rectangle;
}(Shape));
var circle = new Circle(10);
circle.draw();
var rectangle = new Rectangle(10);
rectangle.draw();
