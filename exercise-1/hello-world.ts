let firstName: string = "Tirth";
let lastName: string = "Rabadiya";

const greet = (first: string, last: string): void => {
    console.log(`Hello ${first} ${last}`);
};

greet(firstName, lastName);