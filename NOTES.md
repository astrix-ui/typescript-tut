1) INITIALISATION:-

    | Concept           | Command/Description                         |
    | ----------------- | ------------------------------------------- |
    | Install `tsc`     | `npm install -g typescript`                 |
    | Check version     | `tsc --version`                             |
    | Compile file      | `tsc filename.ts` → `filename.js`           |
    | Specify output    | `tsc filename.ts --outDir dist/`            |
    | Initialize config | `tsc --init` → creates `tsconfig.json`      |
    | Compile project   | `tsc` (using settings from `tsconfig.json`) |


2) TYPES:-

    | **Type**  | **Syntax**             | **Example**                    | **Notes**                   |
    | --------- | ---------------------- | ------------------------------ | --------------------------- |
    | `string`  | `let varName: string`  | `let name: string = "Ayush";`  | Only text values allowed    |
    | `number`  | `let varName: number`  | `let age: number = 21;`        | Integers & decimals allowed |
    | `boolean` | `let varName: boolean` | `let isAdmin: boolean = true;` | Only `true` / `false`       |

    TypeScript enforces strict typing → prevents wrong assignments.

    Errors are caught at compile time, not runtime.

    Improves readability, maintainability, and safety of code.

    eg of a typescript function with strict types:-

            const circ = (d :number) =>{
            return d * Math.PI;
            }

            console.log(circ(10));

            here d :number ensures that the d variable can take only numbers, if we didnt addd it and used a value like "hi", then we would get a result as NaN.


3) ARRAYS

    1. Basic Arrays
    let numbers: number[] = [1, 2, 3, 4];
    let fruits: string[] = ["apple", "banana", "mango"];

    ✅ Ensures all elements are the same type.
    ❌ numbers.push("five") → Error (must be a number).

    2. Array of Objects
    let users: { name: string; age: number }[] = [
    { name: "Ayush", age: 21 },
    { name: "Aditya", age: 22 }
    ];

    Each object must match the defined structure.

    3. Union Type Arrays
    let mixed: (string | number)[] = ["hello", 42, "world", 100];
        (or mixed = ["hello",123,100,"world"];)
        ** BOOLEANS ARE NOT ALLOWED IN THIS MIXED ARRAY **


    Allows multiple types in the same array.

    4. Tuples (Fixed Length + Types)
    A tuple is a fixed-length array where each position has a specific type.
    Unlike normal arrays, where all elements share the same type, tuples allow different types at specific positions.

    let person: [string, number] = ["Ayush", 21];
    
    person[0] must always be a string.
    person[1] must always be a number.

    Length is fixed.

    EXAMPLE OF A 4 ELEMENT TUPLE: // let user: [number, string, boolean, number] = [1, "Ayush", true, 95];


    5. Readonly Tuples
    const coords: readonly [number, number] = [10, 20];

    // coords.push(30); ❌ Error
    Prevents adding/removing elements.

    👉 Arrays = type-safe collections.
    👉 Tuples = stricter, fixed length + specific type per index.
            

4) OBJECTS

    1. Basic Object with Types
    let user = {
    name: "Ayush",
    age: 21
    };


    ✅ Must have name as string and age as number.
    WHEN MODIFYING AN OBJECT, YOU CANT ADD A NEW PROPERTY, like:
            eg: 
                user.gender = "male" //THIS GIVES AN ERROR AS THIS PROPERTY WASNT THERE ORIGINALLY.
    ❌ Extra or wrong types → Error.

    2. Optional Properties
    let car: { make: string; model: string; year?: number } = {
    make: "Tesla",
    model: "Model 3"
    };

    year is optional (can be missing).
    If present, must be a number.

    5. Nested Objects
    let employee: {id: number;
    info: { name: string; department: string };} = {
    id: 101,
    info: {
        name: "Ayush",
        department: "IT"
    }
    };
    Objects can be nested with type safety preserved.

    👉 Objects in TS ensure properties are consistent, typed, and error-free.
    

5) EXPLICIT TYPES

    1. Declare Variables with Explicit Types
    let username: string = "Ayush";
    let userAge: number = 25;
    let isMember: boolean = false;


    - Each variable is explicitly typed.
    - Helps catch type mismatches early.

    2. Function Returning a Specific Type
    function add(a: number, b: number): number {
    return a + b;
    }

    - Parameters (a, b) and return type (number) are clearly defined.
    - Enhances clarity and prevents unintended return types.

    3. Explicit Types for Arrays
    let scores: number[] = [90, 85, 100];
    let names: string[] = ["Alice", "Bob", "Charlie"];

    - Ensures elements in the array are of the intended type.
    - Prevents pushing incorrectly typed values.

    4. Explicit Types for Objects
    let product: { id: number; title: string; inStock: boolean } = {
    id: 1,
    title: "T-shirt",
    inStock: true
    };

    - Clearly defines the structure of the object and its properties.
    - Prevents assigning wrong types or missing keys.

    5. Why Use Explicit Types?

    - Clarity: Code intent is clear to both developers and tools.
    - Safety: Type mismatches are caught at compile time.
    - Maintainability: Easier to understand and refactor later.

6) DYNAMIC (any) TYPES

    The any type allows a variable to hold any value—effectively opting out of TypeScript’s static type checking. This can be useful when migrating existing JavaScript code or dealing with unknown data shapes.

    Code Examples
    1. Basic any Usage
    let dynamic: any = "hello";
    dynamic = 42;
    dynamic = { key: "value" };

    Here, dynamic can be reassigned with different types without error.

    2. any in Arrays
    let mixArr: any[] = ["string", 100, true, { id: 1 }];

    This lets you include values of multiple types in the same array.

    Useful for:
    - Quick prototypes
    - Migrating from JavaScript
    - Interacting with unknown or external data

    Downsides:
    - Disables type safety and editor tooling
    - Can lead to hidden bugs at runtime

7) TYPESCRIPT FUNCTIONS

    1. Basic Function with Typed Parameters & Return
    function add(a: number, b: number): number {
    return a + b;
    }

    - a and b are number.
    - Return type enforced as number.
    - TypeScript ensures type safety—incorrect usage, like add("1", 2), throws a compile-time error. 

    2. Optional Parameters (?)
    function multiply(a: number, b?: number): number {
    return b !== undefined ? a * b : a;
    }

    b is optional.
    - If omitted, TypeScript sets b to undefined.
    - Optional parameters must come after required ones. 

    3. Default Parameter Values
    function greet(name: string, greeting: string = "Hello"): string {
    return `${greeting}, ${name}!`;
    }

    - greeting defaults to "Hello" if not provided.
    - You can omit ? since default value already makes it optional. 
    
    4. Specifying Return Types
    function square(n: number): number {
    return n * n;
    }

    function logMessage(msg: string): void {
    console.log(msg);
    }

    Use : number, : void, etc., for explicit return types.
    TS can often infer the return type, but explicit declarations improve clarity. 
    
    5. Arrow Functions & Function Expressions
        const subtract = (a: number, b: number): number => a - b;

        const multiplyNums = function(x: number, y: number): number {
        return x * y;
        };

    - Arrow functions preserve lexical this.
    - Both can have typed parameters and return values. 
   
    6. Rest Parameters
        function sumAll(...nums: number[]): number {
        return nums.reduce((sum, n) => sum + n, 0);
        }

        // Use:
        sumAll(1, 2, 3, 4); // returns 10

    - ...nums collects arguments into an array of number[].
    - Great for functions with variable-length inputs. 
    
8) TYPE ALIASES

    Type aliases let you create a new name for an existing type. They make code cleaner, reusable, and easier to understand.

    1. Primitive Aliases
    type Username = string;
    type Age = number;

    let userName: Username = "Ayush";
    let userAge: Age = 21;
    
    ✔ Makes intent clearer (Username instead of just string).

    2. Object Aliases
    type Person = {
    name: string;
    age: number;
    isStudent: boolean;
    };

    const p1: Person = {
    name: "Ayush",
    age: 21,
    isStudent: true
    };

    ✔ Reuse the Person type anywhere in your code.

    3. Intersection Aliases
    type Personal = { name: string };
    type Contact = { email: string };

    type Employee = Personal & Contact;

    const emp: Employee = {
    name: "Ayush",
    email: "ayush@example.com"
    };

    ✔ Combine multiple types into one.

    4. Function Aliases
    type MathOperation = (x: number, y: number) => number;

    const add: MathOperation = (a, b) => a + b;
    const multiply: MathOperation = (a, b) => a * b;

    console.log(add(5, 3));       // 8
    console.log(multiply(5, 3));  // 15

    ✔ Makes complex function signatures reusable.


    ✅ Why Use Type Aliases?

    - Improves readability (UserID is clearer than string).
    - Increases reusability across files/functions.
    - Makes maintenance easier—update in one place, apply everywhere.

9) FUNCTION SIGNATURES

    A function signature defines the structure (inputs + output) of a function.
    It ensures functions follow a consistent contract.

    1. Basic Function Signature
    // signature
    let greet: (name: string, age: number) => string;

    // implementation
    greet = (name, age) => {
    return `Hello, my name is ${name} and I am ${age} years old.`;
    };

    console.log(greet("Ayush", 21));

    ✔ Defines what parameters + return type the function must have.

    2. Function with void Return
    let logMessage: (msg: string) => void;

    logMessage = (msg) => {
    console.log("Log:", msg);
    };

    logMessage("System started!"); 

    ✔ void means the function does not return anything.

    3. Function with Union Return
    let formatID: (id: string | number) => string;

    formatID = (id) => {
    return `ID-${id}`;
    };

    console.log(formatID("abc123"));  // ID-abc123
    console.log(formatID(101));       // ID-101

    ✔ Signatures can include union types.

    4. Function Signature with Objects
    type Person = { name: string; age: number };

    let printPerson: (p: Person) => void;

    printPerson = (p) => {
    console.log(`${p.name} is ${p.age} years old.`);
    };

    printPerson({ name: "Ayush", age: 21 });

    ✔ Signatures can take custom object types.

    ✅ Why Use Function Signatures?

    - Enforces consistency between declaration & implementation.
    - Prevents wrong arguments or wrong return types.
    - Improves readability & maintainability in teams.

10) DOM & TYPECASTING

    1. Handling Events with Type Casting

        When you attach event listeners, event.target is often typed as EventTarget. To access element-specific properties like .value, downcast to the proper type:

        element.addEventListener("blur", (event) => {
        const target = event.target as HTMLInputElement;
        console.log(target.value);
        });

        This safely tells TypeScript you know the target is an input element.

    2. Cases for Type Casting

        DOM Elements: Casting allows safe access to element-specific properties.

        const btn = document.getElementById("submitBtn") as HTMLButtonElement;
        btn.disabled = true;

        Unknown/any Data: When data comes from external sources or libraries without type definitions, casting ensures TypeScript treats it correctly.

        let apiResponse: any = { name: "Alice", age: 25 };
        const user = apiResponse as Person;

11) CLASSES

    Classes in TypeScript let you leverage Object-Oriented Programming (OOP) features—organizing data and behavior cleanly using familiar constructs like constructors, properties, and methods.

    1. Basic Class Structure

            class Person {
            name: string;
            age: number;

            constructor(name: string, age: number) {
                this.name = name;
                this.age = age;
            }

            greet(): string {
                return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
            }
            }

            // Create multiple Person objects
            const p1 = new Person("Ayush", 21);
            const p2 = new Person("Aditya", 22);
            const p3 = new Person("Aadya", 20);

            // Array of Person objects
            const people: Person[] = [p1, p2, p3];

            // Loop through the array
            people.forEach((person) => {
            console.log(person.greet());
            });

    - constructor initializes properties.
    - greet() is a method available on class instances.

12) ACCESS MODIFIERS

    | Modifier    | Accessible From      | Can Be Reassigned After Init?   |
    | ----------- | -------------------- | ------------------------------- |
    | `public`    | Anywhere             | Yes                             |
    | `private`   | Declaring class only | Yes (within class only)         |
    | `protected` | Class + subclasses   | Yes (within class/subclasses)   |
    | `readonly`  | Anywhere             | No (if in class or constructor) |

13) INTERFACES

    Interfaces define the structure of an object, ensuring it has specific properties and types. They are similar to type aliases but are primarily used for object shapes and can be extended.

    interface Person {
    name: string;
    age: number;
    }

    const ayush: Person = {
    name: "Ayush",
    age: 21
    };
    
    Why Use Interfaces?
        - Clarity: Explicitly defines object structure.
        - Consistency: Helps catch mismatches at compile time.
        - Scalability: Easily extendable for larger codebases.

14) GENERICS

    Generics let you write reusable, type-safe code that works across different types without sacrificing type safety.

    1. Generic Function
    function echo<T>(value: T): T {
    return value;
    }

    console.log(echo<string>("Hello")); // "Hello"
    console.log(echo<number>(123));     // 123


    - <T> is a type parameter placeholder.
    - When calling, you can explicitly specify T, or let TypeScript infer it automatically:

    console.log(echo("World")); // Type inferred as string

    2. Generic Interface
    interface Pair<T, U> {
    first: T;
    second: U;
    }
    const userPair: Pair<string, number> = {
    first: "Ayush",
    second: 21
    };

    Defines a flexible shape for objects that can hold two values of arbitrary types.

    3. Generic Class
    class Container<T> {
    private content: T;

    constructor(value: T) {
        this.content = value;
    }

    getContent(): T {
        return this.content;
    }
    }

    const numberBox = new Container<number>(42);
    console.log(numberBox.getContent()); // 42

    const stringBox = new Container("Hello Generics");
    console.log(stringBox.getContent()); // "Hello Generics"

    4. Generic Constraints
    interface Lengthwise {
    length: number;
    }

    function logLength<T extends Lengthwise>(item: T): T {
    console.log(item.length);
    return item;
    }

    logLength("Hello");            // 5
    logLength([1, 2, 3]);          // 3
    // logLength(123);            // Error: number doesn't have 'length'

    T extends Lengthwise ensures that whatever type T is, it must have a .length property.

15) ENUMS

    An enum (enumeration) is a special data type in TypeScript that allows you to define a set of named constants.
    Enums make your code more readable and organized by giving meaningful names to values (instead of using plain strings or numbers directly).

        enum Role {
        Admin = "ADMIN",
        User = "USER",
        Guest = "GUEST"
        }

        function checkAccess(role: Role) {
        if (role === Role.Admin) {
            console.log("Full access granted.");
        } else if (role === Role.User) {
            console.log("Limited access granted.");
        } else {
            console.log("Guest access only.");
        }
        }

        checkAccess(Role.Admin); // Full access granted.
        checkAccess(Role.Guest); // Guest access only.


