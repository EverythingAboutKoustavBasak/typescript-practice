/*
/*  1. An interface in TypeScript is a way to define the structure of an object. 
    2.  It tells the compiler what properties and types an object should have. 
    3. It's like a blueprint for objects.

Abstract method: we only signature of the method ( there is no implementation)


interface InterfaceName
{
properties
abstract methods
}

1 Regular properties
2 Optional properties
3 Readonly properties & function types
4 Extending interfaces
5 Class implements interface

*/


/*
==============================================================================
     INTERFACE, TYPE, CLASS, ABSTRACT CLASS IN TYPESCRIPT - REMEMBER POINTS
==============================================================================

 A, B = class      C, D, E = interface      T, T1, T2 = type

 IN ONE LINE
------------------------------------------------------------------------------
 interface       -> describes the shape of an object (what it must have)
 type            -> gives a name to ANY type (object, union, tuple...)
 class           -> shape + working code, creates objects with new
 abstract class  -> half-finished class, the child classes complete it
------------------------------------------------------------------------------

 COMPARISON
------------------------------------------------------------------------------
                          | INTERFACE | TYPE | CLASS | ABSTRACT CLASS
------------------------------------------------------------------------------
 Create object with new   |    NO     |  NO  |  YES  |  NO
 Constructor with code    |    NO     |  NO  |  YES  |  YES
 Property with a value    |    NO     |  NO  |  YES  |  YES
 Method with a body       |    NO     |  NO  |  YES  |  YES
 Method without a body    |    YES    |  YES |  NO   |  YES (abstract)
 private / protected      |    NO     |  NO  |  YES  |  YES
 static                   |    NO     |  NO  |  YES  |  YES
 readonly, optional (?)   |    YES    |  YES |  YES  |  YES
 Union  string | number   |    NO     |  YES |  NO   |  NO
 Exists when code runs    |    NO     |  NO  |  YES  |  YES
------------------------------------------------------------------------------

 EXTENDS / IMPLEMENTS
------------------------------------------------------------------------------
 class B extends A                    -> only ONE class
 class A implements C, D              -> MANY interfaces
 interface E extends C, D             -> MANY interfaces
 interface C extends A                -> allowed (takes the shape, not the code)
 type T = T1 & T2                     -> combines types
 class B extends A implements C, D    -> extends first, then implements
------------------------------------------------------------------------------

 INTERFACE
------------------------------------------------------------------------------
 1. Only names and types. No values, no code.
 2. new C() is not possible, but const obj: C = {...} is.
 3. class A implements C -> A must declare all required members of C again.
 4. Those members must be public in A.
 5. Optional members (?) can be left out.
 6. interface C declared twice -> merged into one.
------------------------------------------------------------------------------

 TYPE
------------------------------------------------------------------------------
 1. Uses =   ->  type T = { x: string };
 2. Can do what an interface can't:
      union         ->  type T = string | number;
      tuple         ->  type T = [string, number];
      fixed values  ->  type T = "x" | "y";
 3. type T declared twice -> error.
------------------------------------------------------------------------------

 CLASS
------------------------------------------------------------------------------
 1. Members are public by default.
 2. Only ONE constructor with a body.
 3. class B extends A -> the constructor of B must call super() before this.
 4. static member x: use A.x, not obj.x
 5. const obj: A = new B();  -> parent type can hold a child object.
------------------------------------------------------------------------------

 ABSTRACT CLASS
------------------------------------------------------------------------------
 1. abstract class A -> new A() is not possible. Use new B() (the child).
 2. A can mix methods with code and abstract methods (no code).
 3. B must write all abstract methods of A, or be abstract too.
 4. abstract methods are allowed only in an abstract class.
------------------------------------------------------------------------------

 WHICH ONE SHOULD I USE?
------------------------------------------------------------------------------
 Shape of an object, test data, API response    -> interface (or type)
 Union or fixed values: "x" | "y"               -> type
 Data + methods, Playwright page object         -> class
 Shared code for child classes, base page       -> abstract class
------------------------------------------------------------------------------

 DIFFERENT FROM JAVA
------------------------------------------------------------------------------
 1. Interface properties have no value (in Java they are constants).
 2. Interface methods can't have a body (Java has default methods).
 3. An interface can describe a plain { } object.
 4. Only one constructor body per class (Java allows many).
 5. Members are public by default (Java: package-private).
------------------------------------------------------------------------------
*/


//Example 1: Basic interface


interface Person
{
    name:string;
    age: number;
}

let student: Person= { 
    name:"john", 
    age:30
}

console.log(student.name);
console.log(student.age);
console.log(student); //{ name: 'john', age: 30 }



//Example 2: Optional Properties  (?)

interface Employee
{
    eid:number;
    ename:string;
    edepartment?:string;  // optional property

}

let emp:Employee={
eid:101,
ename:"john"
}

let emp1:Employee={
    eid:102,
    ename:"Smith",
    edepartment:"accounts"
    }
    

console.log(emp.eid,emp.ename,emp.edepartment); //101 john undefined
console.log(emp1.eid,emp1.ename,emp1.edepartment);  //102 Smith accounts


//Example 3: Readonly Properties (readonly to prevent modification) & Function type/Method

interface Book
{
    title:string;
    readonly isbn:string;

    display():void;   // abstract method
}


let b1: Book={

    title:"Learn Playwright",
    isbn:"123-ABC",

    display()
    {
        console.log(b1.isbn,b1.title);
    }
}

console.log(b1.title); //Learn Playwright
console.log(b1.isbn); //123-ABC
b1.display();

console.log("After changing values...");

b1.title="Learn TypeScript";
console.log("After changing title:",b1.title);

//b1.isbn="123-XYZ";  // Error: Cannot assign to 'isbn' because it is a read-only property



//Example 4: Extending Interfaces (Inheritance is applicable)

/*
//Parent interface
interface Animal
{
    name: string;
}

//Child interface
interface Dog extends Animal{
    color:string;
}


let mydog:Dog={
    name:"Buddy",
    color:"Black"
}

console.log(mydog.name,mydog.color); //Buddy Black

*/


//Example 5: 
// class can extends another class
// interface can extends another interface

// class can implement interface

interface Animal{
    name:string;
    sound():void;
}

class Dog implements Animal{

 name:string;  // inherited from interface Animal
 color:string; // property belongs to Dog

 constructor(name:string,color:string)
 {
  this.name=name;  
  this.color=color;  
  
 }

 sound()
 {
    console.log("bark...")
 }

}

let pet=new Dog("Tommy","Black");
console.log(pet.name);
console.log(pet.color);
pet.sound();