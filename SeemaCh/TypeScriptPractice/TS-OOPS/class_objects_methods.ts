/*
class : class is an blueprint of object where we can define properties and methods.
object : Object is an instance of class through which we can access the properties and attributes of 
       class and we can also access the methods of class through object

method: Method is a function that is defined inside a class and can be called on an instance of that 
        class.

Class Properties: When we declare the properties as class-level or attributes at the class 
            level, then it is called a class property. 

constructor : The constructor is responsible for creating memory for the object, and it is, 
             by default, called whenever we create an object of the class. 
             
             A constructor is a special method inside a JavaScript class that automatically 
             executes when we create a new object using the new keyword.

*/

// class is blueprint of object where we can define properties and methods.
class Employee {
    // declare class properties
    emp_name: string
    emp_age : number
    emp_salary : number 



    constructor(emp_name1: string, emp_age1: number, emp_salary1: number) 
    // parameter of the constructor: we are initializing the property of the class through the constructor parameters.
    {
        // this keyword refers to  : this property belongs to the current instance of the class.
        this.emp_name = emp_name1 //this keyword is used to refer the current instance of the class.
        this.emp_age = emp_age1
        this.emp_salary = emp_salary1
        console.log("----------Welcome----------")
      // We can call the method inside the constructor of the class.
       this.showGreeting()

    }

    showGreeting() {
        console.log("Welcome to IT organization")
    }   

    show_Employee_Name() {
        console.log("Employee Name :", this.emp_name)
    }
    show_Employee_Age() {
        console.log("Employee Age :", this.emp_age)
    }
    show_Employee_Salary() {
        console.log("Employee Salary :", this.emp_salary)
    }

}
// create object of class
// We need to create object of class to access the properties and methods of class.
const emp1 = new Employee("John Doe", 30, 50000) // provide the values for the constructor parameters in the object of the class.


//emp1.showGreeting()
emp1.show_Employee_Name()
emp1.show_Employee_Age()
emp1.show_Employee_Salary()

class Student{
// declare property
    std_name: string
    std_age: number

 //construction parameter helps in initalizing the property of the class 

 constructor(name2: string, age2:number){
 this.std_name = name2
 this.std_age = age2

  this.StudentName()
 //console.log("Welcome team")
 }

  StudentName(){
   console.log("Name of student", this.std_name)
  }

  StudentAge(){
   console.log("Age of student", this.std_age)

  }

}

const std = new Student("Aisha", 20)
std.StudentName()
std.StudentAge()
