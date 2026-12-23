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

*/


class Employee {
    // declare class properties
    emp_name: string
    emp_age : number
    emp_salary : number
    // declare and initialize the property
    emp_address = "Pune, vimar nagar"

    // constructor of class
    constructor(emp_name1: string, emp_age1: number, emp_salary1: number) {
        console.log("----------Welcome----------")
        // Parameter of the constructor: we are initializing the property of the class. 
        this.emp_name = emp_name1
        this.emp_age = emp_age1
        this.emp_salary = emp_salary1
        // call method inside the constructor
        this.ShowGreeting()
    }


    ShowGreeting() {
        console.log("Welcome to IT organization")
    }

    show_Employee_Name() {
        console.log("Employee Name :", this.emp_name)
    }

    Show_Employee_Age() {
        console.log("Employee Age :", this.emp_age)
    }

    Show_Employee_Salary() {
        console.log("Employee Salary :", this.emp_salary)
    }

    ShowEmployeeDetails() {
        this.show_Employee_Name()
        this.Show_Employee_Age()
        this.Show_Employee_Salary()
        console.log("Address :", this.emp_address)
    }

    Addition(n1: number, n2: number, n3: number) {
        console.log("Add output :", n1+n2+n3)
    }

}

// create object of the class
const emp = new Employee("rahul", 29, 50000)
//emp.ShowGreeting()
// emp.show_Employee_Name()
// emp.Show_Employee_Age()
// emp.Show_Employee_Salary()

emp.ShowEmployeeDetails()

// const emp2 = new Employee()
emp.Addition(40, 50, 60)
