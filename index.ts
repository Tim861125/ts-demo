
interface User {
  name: string;
  id: number;
  isPremium?: boolean;
  greet(): any;
}

class UserAccount {
  name: string;
  id: number;
  isPremium: boolean;

  constructor(name: string, id: number) {
    this.name = name;
    this.id = id;
    this.isPremium = id % 2 === 0;
  }

   greet(): string {
    return `Hello, ${this.name}! Your user ID is ${this.id}.`;
  }
}

const user: User = new UserAccount("Alice", 123);
console.log(user.greet());
console.log(`Is user premium? ${user.isPremium ? 'Yes' : 'No'}`);

function getFirstElement<T>(arr: T[]): T | undefined {
  return arr.length > 0 ? arr[0] : undefined;
}

const numbers = [1, 2, 3, 4, 5];
const firstNumb = getFirstElement(numbers);
console.log(`The first number is: ${firstNumb}`);

const strings = ["apple", "banana", "cherry"];
const firstString = getFirstElement(strings);
console.log(`The first string is: ${firstString}`);

const emptyArray: boolean[] = [];
const firstEmpty = getFirstElement(emptyArray);
console.log(`First element of empty array: ${firstEmpty}`);

