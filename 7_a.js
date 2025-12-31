// . Protected конструктор и фабричный метод
// Создайте класс User с protected конструктором. Реализуйте AdminUser, создающий экземпляры User через статический метод createUser().
var User = /** @class */ (function () {
    function User(name) {
        this.name = name;
    }
    return User;
}());
var AdminUser = /** @class */ (function () {
    function AdminUser() {
    }
    AdminUser.createUser = function (name) {
        return new User(name);
    };
    return AdminUser;
}());
var user = AdminUser.createUser('Alice');
console.log(user);
