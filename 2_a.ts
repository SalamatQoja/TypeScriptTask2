// 2. Protected метод в родительском классе
// Создайте класс BankAccount с protected методом calculateInterest(). Унаследуйте SavingsAccount и вызовите этот метод внутри класса.

class BankAccounta {
    protected balance: number;

    constructor(balance: number) {
        this.balance = balance;
    }

    protected calculateInterest(rate: number): number {
        return this.balance * rate;
    }
}

class SavingsAccounta extends BankAccounta {
    constructor(balance: number) {
        super(balance);
    }

    public getnumbera(rate: number): number {
        return this.calculateInterest(rate);
    } 
}

let accounta = new SavingsAccounta(1000);
console.log(accounta.getnumbera(0.05));