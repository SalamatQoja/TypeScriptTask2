// 6. Protected поле в базовом классе и доступ в подклассах
// Создайте класс Book с protected полем title. Унаследуйте EBook и PrintedBook, изменяя title в конструкторах.

class Book{
    protected title: string;

    constructor(title: string){
        this.title = title;
    }
}

class EBook extends Book{
    constructor(title: string){
        super(title);
    }

    public getTitle():string{
        return this.title;
    }
}

class PrintedBook extends Book{
    constructor(title: string){
        super(title);
    }

    public newTitle(): void{
        console.log(`This new title ${this.title}`);
    }
}

let importantt = new EBook('Learn Typescript');
importantt.getTitle();

let important2 = new PrintedBook('Study Typescript');
important2.newTitle();