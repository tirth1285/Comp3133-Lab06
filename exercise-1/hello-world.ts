let firstName: string = "Dhairya";
let lastName: string = "Gohel";

const greet = (first: string, last: string): void => {
    console.log(`Hello ${first} ${last}`);
};

greet(firstName, lastName);