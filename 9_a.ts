// 10. Protected список в классе
// Создайте класс School с protected списком students. Унаследуйте HighSchool и добавьте метод addStudent(), работающий с students.

class School{
    protected students: string[];

    constructor(){
        this.students = [];
    }

    protected getStudents(): string[]{
        return this.students;
    }
}

class HighSchool extends School{
    constructor(){
        super();
    }

    public addStudent(student: string): void{
        this.students.push(student);
    }

    public listStudents(): string[]{
        return this.getStudents();
    }
}

let NameStudents = new HighSchool();
NameStudents.addStudent('Sarah');
NameStudents.addStudent('Tom');
console.log(NameStudents.listStudents());