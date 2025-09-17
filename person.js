export class Person {
  constructor(fullName, birthYear) {
    this.fullName = fullName;
    this.birthYear = birthYear;
  }

  get age() {
    const currentYear = new Date().getFullYear();
    return currentYear - this.birthYear;
  }

  getInfo() {
    return `Full name: ${this.fullName}, Age: ${this.age}`;
  }
}
