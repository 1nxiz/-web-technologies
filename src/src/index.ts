interface animal{
  name: string;
  move(): void;
  sound?(): void;
}

class Cat implements animal {
  constructor( public name : string) {}
  move(): void {
    console.log(`${this.name} топає на лапках`);
  }
  sound(): void {
    console.log("MEW");
  }
}

class Bird implements animal{
  constructor( public name: string){}
  move(): void {
    console.log(`${this.name} літає`);
  }
  sound(): void {
    console.log("кчау");
  }
}

class Fish implements animal{
  constructor( public name: string){}
  move(): void {
    console.log(`${this.name} мувається у воді`);
  }
  sound(): void {
    console.log("бульк бульк");
  }
}

const cat = new Cat ("сігмаМурчик");
const bird = new Bird ("Маквін");
const fish = new Fish ("Тестостерон");

cat.move();
cat.sound();
bird.move();
bird.sound();
fish.move();
fish.sound();


interface Shape{
  getArea(): number
  getPerimeter(): number
  scale(factor: number): void;
}

class Circle implements Shape {
 constructor( public radius: number){}
  getArea(): number {
    return Math.PI * this.radius * this.radius;
  }
  getPerimeter(): number {
    return 2 * Math.PI * this.radius;
  }
  scale(factor: number): void {
    this.radius *= factor;
  }

}

class Rectangle implements Shape{
 constructor(public width: number, public height: number ){}
  getArea(): number {
    return this.width * this.height;
  }
  getPerimeter(): number {
    return 2 * (this.width + this.height);
  }
  scale(factor: number): void {
    this.width *= factor;
    this.height *= factor;
  }
}

class Triangle implements Shape{
constructor(public a: number, public b: number, public c: number){}
  getArea(): number {
   const s = (this.a + this.b + this.c) / 2;
    return Math.sqrt(s * (s - this.a) * (s - this.b) * (s - this.c));
  }
  getPerimeter(): number {
       return this.a + this.b + this.c;

  }
  scale(factor: number): void {
     this.a *= factor;
    this.b *= factor;
    this.c *= factor;
  }

}
const shapes: Shape[] =[
  new Circle(5),
  new Rectangle(4 , 6),
  new Triangle(3, 4, 5),
];

shapes.forEach(shape => shape.scale(2));

let totalArea = 0;
let totalPerimeter = 0;

for( const shape of shapes){
  totalArea +=shape.getArea();
  totalPerimeter +=shape.getPerimeter();
}

console.log(totalArea.toFixed(2));
console.log(totalPerimeter.toFixed(2));



abstract class Car {
  constructor(
    protected brand: string,  
    public model: string,     
    private year: number     
  ) {}

  abstract getInfo(): void;
}


class BMW extends Car {
  constructor(model: string, year: number, private hasTurbo: boolean) {
    super("BMW", model, year); 
  }

  getInfo(): void {
    console.log(`Марка: ${this.brand}, Модель: ${this.model}, Турбо: ${this.hasTurbo}`);
  }
}

class Toyota extends Car {
  constructor(model: string, year: number, private hybrid: boolean) {
    super("Toyota", model, year);
  }

  getInfo(): void {
    console.log(`Марка: ${this.brand}, Модель: ${this.model}, Гібрид: ${this.hybrid}`);
  }
}

class Tesla extends Car {
  constructor(model: string, year: number, private autopilot: boolean) {
    super("Tesla", model, year);
  }

  getInfo(): void {
    console.log(`Марка: ${this.brand}, Модель: ${this.model}, Автопілот: ${this.autopilot}`);
  }
}

const cars: Car[] = [
  new BMW("X5", 2020, true),
  new BMW("M3", 2022, false),
  new Toyota("Camry", 2018, true),
  new Toyota("Corolla", 2021, false),
  new Tesla("Model 3", 2023, true),
  new Tesla("Model Y", 2024, true),
];

cars.forEach(car => car.getInfo());


interface Payable {
  pay(): void;
}

abstract class Employee implements Payable {
  constructor(
    public name: string,
    protected age: number,
    protected salary: number
  ) {}

  abstract getAnnualBonus(): number;
  abstract pay(): void;
}

class Developer extends Employee {
  getAnnualBonus(): number {
    return this.salary * 0.1;
  }

  pay(): void {
    console.log(`${this.name} отримав зарплату ${this.salary}`);
  }
}


class Manager extends Employee {
  getAnnualBonus(): number {
    return this.salary * 0.2;
  }

  pay(): void {
    console.log(`${this.name} отримав зарплату ${this.salary}`);
  }
}

const employees: Employee[] = [
  new Developer("Ваньок", 25, 3000),
  new Developer("Олежик", 28, 3500),
  new Manager("Анна", 35, 5000),
  new Manager("Марія", 40, 6000),
];

let totalBonus = 0;
employees.forEach(e => {
  e.pay();
  totalBonus += e.getAnnualBonus();
});

console.log("Загальна сума бонусів:", totalBonus);


interface Course {
  name: string;
  durationHours: number;
  students: string[];
}

class OnlineCourse implements Course {
  students: string[] = [];

  constructor(public name: string, public durationHours: number) {}

  registerStudent(student: string): void {
    if (!this.isStudentRegistered(student)) {
      this.students.push(student);
    }
  }

  isStudentRegistered(student: string): boolean {
    return this.students.includes(student);
  }
}

class CourseManager {
  private courses: Course[] = [];

  addCourse(course: Course): void {
    this.courses.push(course);
  }

  removeCourse(courseName: string): void {
    this.courses = this.courses.filter(c => c.name !== courseName);
  }

  findCourse(courseName: string): Course | undefined {
    return this.courses.find(c => c.name === courseName);
  }

  listCourses(): void {
    this.courses.forEach(c =>
      console.log(`${c.name} (${c.durationHours} годин) → Студенти: ${c.students.join(", ")}`)
    );
  }
}

const course1 = new OnlineCourse("TypeScript", 40);
const course2 = new OnlineCourse("Node.js", 50);

const manager = new CourseManager();
manager.addCourse(course1);
manager.addCourse(course2);

course1.registerStudent("Іван");
course1.registerStudent("Анна");
course2.registerStudent("Марія");

manager.listCourses();


interface LibraryItem {
  title: string;
  author: string;
  borrow(): void;
}

class Book implements LibraryItem {
  private borrowed = false;

  constructor(public title: string, public author: string, public pages: number) {}

  borrow(): void {
    this.borrowed = true;
    console.log(`Книга "${this.title}" позичена.`);
  }
}

class Magazine implements LibraryItem {
  private borrowed = false;

  constructor(public title: string, public author: string, public issueNumber: number) {}

  borrow(): void {
    this.borrowed = true;
    console.log(`Журнал "${this.title}" позичений.`);
  }
}

class DVD implements LibraryItem {
  private borrowed = false;

  constructor(public title: string, public author: string, public duration: number) {}

  borrow(): void {
    this.borrowed = true;
    console.log(`DVD "${this.title}" позичений.`);
  }
}

class Library {
  private items: LibraryItem[] = [];

  addItem(item: LibraryItem): void {
    this.items.push(item);
  }

  findItemByName(name: string): LibraryItem | undefined {
    return this.items.find(i => i.title === name);
  }

  listItems(): void {
    this.items.forEach(i => console.log(`${i.title} by ${i.author}`));
  }
}

const library = new Library();
library.addItem(new Book("1984", "Джордж Орвелл", 328));
library.addItem(new Magazine("Forbes", "Редакція", 45));
library.addItem(new DVD("Inception", "Крістофер Нолан", 148));

library.listItems();
const book = library.findItemByName("1984");
book?.borrow();

