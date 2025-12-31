// 5. Интерфейс с protected методом через класс
// Создайте интерфейс Drawable. Реализуйте его в абстрактном классе Shape, добавив protected метод drawShape(). Унаследуйте Circle и Rectangle, вызывая drawShape().

interface drawAble{
    draw(): void;

}

abstract class Shape implements drawAble{
    protected value: number;

    constructor(value: number){
        this.value = value;
    }

    protected abstract drawShape():void
        public draw(): void {
            this.drawShape();
        }
}

class Circle extends Shape{
    constructor(value: number) {
        super(value);
    }

    protected drawShape(): void {
        console.log(`Risuem krug s raduisom ${this.value}`);
    }
}

class Rectangle extends Shape{
    constructor(value: number) {
        super(value);
    }

    protected drawShape(): void {
        console.log(`Risuem pryamougolnik storoni ${this.value}`);
    }
}

let circle = new Circle(10);
circle.draw();

let rectangle = new Rectangle(20);
rectangle.draw();
