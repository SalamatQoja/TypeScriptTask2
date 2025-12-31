// 8. Protected метод в абстрактном классе
// Создайте абстрактный класс Account с protected методом validate(). Реализуйте SavingsAccount, вызывая validate() перед операциями.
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
var Account = /** @class */ (function () {
    function Account(value) {
        this.value = value;
    }
    Account.prototype.validate = function () {
        console.log("".concat(this.value));
    };
    return Account;
}());
var SavingsAccount = /** @class */ (function (_super) {
    __extends(SavingsAccount, _super);
    function SavingsAccount(value) {
        return _super.call(this, value) || this;
    }
    SavingsAccount.prototype.ImportantOperation = function () {
        this.validate();
        console.log('Operatsya pered validate');
    };
    return SavingsAccount;
}(Account));
var savings = new SavingsAccount(1000);
savings.ImportantOperation();
