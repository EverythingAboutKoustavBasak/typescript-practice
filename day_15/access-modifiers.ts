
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