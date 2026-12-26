//super() - used to invoke immediate parent class constructor
//super - used to invoke immediate parent class method

//super - cannot be used to invoke the parent class proprty. (In Java, it is possible)

class Parent{

    num:number=10;

    constructor()
    {
        console.log("This is Parent class constructor..")
    }

    display()
    {
        console.log("This is display() method from Parent class...")
    }
}


class Child extends Parent{

    num:number=20;   // overriden

    constructor()
    {
        super(); // this will call parent class constructor (must be called)
        console.log("This is child class constructor...")
    }

    show()
    {
        //console.log(super.num); // parent's num //TS doesn't support super.num to access parent class properties directly like Java does.
        console.log(this.num); //20
        console.log("This is show() method from teh child class...")
    }

    //overrided method
    display()
    {
        console.log("This is display() method from child class....")
        super.display(); // This will inoke paranet class method
    }

}


let c1=new Child();

c1.show();  // child class

c1.display(); //child class


/**
 * 
 * ⚠️ Inside an overridden method, don't use this by mistake:

        override sound(): void {
        this.sound();    // 💥 calls itself forever → "Maximum call stack size exceeded"
        }
 * Limits
        - Only inside the class. You can't use it on an object from outside:
              const d = new Dog();
              d.super.sound();   // ❌ not possible
        - Not for private methods. public and protected ones work.
        - Not for arrow function methods. sound = () => { } is a property, not a method, so super.sound() can't find it. This matters for your student-class-demo.ts, where you have that style commented out.
 * 
        Important point 
        - for methods - the supen is not mandotary to come firdt but for constructor it should mandatro to use it first.
 * 
 */