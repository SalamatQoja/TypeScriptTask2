// 6. Protected поле в базовом классе и доступ в подклассах
// Создайте класс Book с protected полем title. Унаследуйте EBook и PrintedBook, изменяя title в конструкторах.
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
var Book = /** @class */ (function () {
    function Book(title) {
        this.title = title;
    }
    return Book;
}());
var EBook = /** @class */ (function (_super) {
    __extends(EBook, _super);
    function EBook(title) {
        return _super.call(this, title) || this;
    }
    EBook.prototype.Title = function () {
        return this.title;
    };
    return EBook;
}(Book));
var PrintedBook = /** @class */ (function (_super) {
    __extends(PrintedBook, _super);
    function PrintedBook() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    PrintedBook.prototype.newTitle = function () {
        console.log("This new title ".concat(this.title));
    };
    return PrintedBook;
}(Book));
var importantt = new EBook('Learn Typescript');
importantt.Title();
var important2 = new PrintedBook('Study Typescript');
important2.newTitle();
