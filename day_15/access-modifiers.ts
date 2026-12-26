/*
==========================================================================
              ACCESS MODIFIERS IN TYPESCRIPT - REMEMBER POINTS
==========================================================================

 WHO CAN ACCESS IT?
--------------------------------------------------------------------------
 MODIFIER          | SAME CLASS | CHILD CLASS | OUTSIDE (object)
--------------------------------------------------------------------------
 public (default)  |    YES     |     YES     |      YES
 protected         |    YES     |     YES     |      NO
 private           |    YES     |     NO      |      NO
--------------------------------------------------------------------------

 WHERE CAN WE USE THEM?
--------------------------------------------------------------------------
 YES -> property, method, static member, getter/setter,
        constructor, constructor parameter
 NO  -> class itself, normal function, let/const variable,
        interface members
--------------------------------------------------------------------------

 REMEMBER POINTS
--------------------------------------------------------------------------
 1. If we write nothing, the member is PUBLIC.
 2. public/private -> which CODE can use a property or method
 3. readonly is NOT an access modifier. It stops the value from being
    changed outside the constructor. Can be combined: private readonly
 4. constructor(private name: string) {} is a shortcut:
    it creates the property AND sets its value.
 5. private/protected are checked only by TypeScript, not when the
    code runs. tsx does not check them. VS Code and tsc do.
 7. '#' is truly private, even when the code runs.
 8. Good habit: start with private, open it up only when needed.
--------------------------------------------------------------------------

 JAVA vs TYPESCRIPT
--------------------------------------------------------------------------
                    | JAVA                      | TYPESCRIPT
--------------------------------------------------------------------------
 Default            | package-private           | public
 protected          | child + same package      | child classes only
 Share a class      | public class              | export class
 private at runtime | enforced                  | not enforced (use #)
--------------------------------------------------------------------------

 IN PLAYWRIGHT (PAGE OBJECT MODEL)
--------------------------------------------------------------------------
 public    -> actions used by tests:     login(), addToCart()
 private   -> locators, helper methods used only in that page
 protected -> things child pages need:   page, open() in BasePage
 readonly  -> locators and page, so nobody replaces them by accident
--------------------------------------------------------------------------
*/





//Parent class

class Person1
{
    public name: string; // public property - accessible anywhere
    protected age: number;  // protected property - accessible within the class and its subclasses.
    private ssn:number;  // private property - accessible only within this class

    constructor(name:string, age:number, ssn:number)
    {
        this.name=name;
        this.age=age;
        this.ssn=ssn;
    }

   public displayinfo()
    {
        console.log("Name:",this.name);
        console.log("Age:",this.age);
        console.log("SSN:",this.ssn);
        
    }
    
}


//Child class
class Employee extends Person1
{
    private employeeId:number;

    constructor(name:string, age:number,ssn:number,employeeId:number)
    {
        super(name,age,ssn);
        this.employeeId=employeeId;
    }

    public showEmployeeDetails()
    {
        console.log(this.name);   // public - accessible
        console.log(this.age);   // protected - accessible
        //console.log(this.ssn);  // Error:private property
        console.log(this.employeeId);  // private, still we cann access since it is declared inside the same class
    }

}


let emp=new Employee("John",30,212312312,101);

emp.displayinfo();
emp.showEmployeeDetails();


console.log(emp.name); // accessible 
//console.log(emp.age); // Not accessible 
//console.log(emp.ssn); // Not accessible

//tsx still prints 101, because it removes private before running the code. JavaScript never knew the property was private.
// private is a "Do not enter" sign. Honest people stop, but the door still opens. # is a real lock.
// console.log(`provate emp is - ${emp.employeeId}`) 