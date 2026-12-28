// Interface
interface Printable {
  details(): string
}

// Class with properties, constructor and methods
class Person {
  constructor(public name: string) {}
}

// Inheritance and interface implementation
class Student extends Person implements Printable {
  constructor(name: string, public id: number, public department: string) {
    super(name)
  }

  details(): string {
    return `${this.id}: ${this.name} (${this.department})`
  }
}

// Array of Student objects
const students: Student[] = [
  new Student('Mahi', 1, 'CSE'),
  new Student('Ravi', 2, 'ECE'),
  new Student('Kiran', 3, 'IT'),
]
students.forEach((s) => console.log(s.details()))
