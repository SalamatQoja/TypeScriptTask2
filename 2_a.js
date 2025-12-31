// 2. Protected метод в родительском классе
// Создайте класс BankAccount с protected методом calculateInterest(). Унаследуйте SavingsAccount и вызовите этот метод внутри класса.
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
var BankAccount = /** @class */ (function () {
    function BankAccount(balance) {
        this.balance = balance;
    }
    BankAccount.prototype.calculateInterest = function (rate) {
        return this.balance * rate;
    };
    return BankAccount;
}());
var SavingsAccount = /** @class */ (function (_super) {
    __extends(SavingsAccount, _super);
    function SavingsAccount(balance) {
        return _super.call(this, balance) || this;
    }
    SavingsAccount.prototype.getInterest = function (rate) {
        return this.calculateInterest(rate);
    };
    return SavingsAccount;
}(BankAccount));
var account = new SavingsAccount(1000);
console.log(account.getInterest(0.05));
