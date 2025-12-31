// 8. Protected метод в абстрактном классе
// Создайте абстрактный класс Account с protected методом validate(). Реализуйте SavingsAccount, вызывая validate() перед операциями.

abstract class Account{
    protected value: number;

    constructor(value: number){
        this.value = value;
    }

    protected validate():void{
        console.log( `${this.value}`);
    }
}

class SavingsAccount extends Account{
    constructor(value: number){
        super(value);
    }
    
    public ImportantOperation():void{
        this.validate();
        console.log('Operatsya pered validate');
    }
}

let savings = new SavingsAccount(1000);
savings.ImportantOperation();

