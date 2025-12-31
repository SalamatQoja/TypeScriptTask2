// . Protected конструктор и фабричный метод
// Создайте класс User с protected конструктором. Реализуйте AdminUser, создающий экземпляры User через статический метод createUser().

class User{
    protected name: string;

    constructor(name: string){
        this.name = name;
    }
}

class AdminUser{
    static createUser(name: string): User{
        return new User(name);
    }
}

let user = AdminUser.createUser('Alice');
console.log(user);