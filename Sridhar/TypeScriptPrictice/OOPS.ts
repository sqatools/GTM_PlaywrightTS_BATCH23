/*
Class - Class is a blueprit for creating objects,where we can define proerties of an object
Object - Object is an instance of a class,which contains properties and methods defined in the class
Mehods - Methods are functions defined inside a class,which can be called be called on an object of that class 
*/

class Employee {
    // Properties of the class
    emp_Name : string 
    emp_Age : number
    emp_Salary : number

    constructor(emp_Name : string , emp_Age : number, emp_Salary : number) {
        this.emp_Name = emp_Name;
        this.emp_Age = emp_Age;
        this.emp_Salary = emp_Salary;

        console.log("Employee Class Constructor");
    }   
   
    ShowGreetings() {
        console.log("Hello, Welcome to TypeScript OOPS");
    }   

    ShowEmployeeName() {
        console.log("Employee Name is : " + this.emp_Name);
    }

    ShowEmployeeAge() {
        console.log("Employee Age is : " + this.emp_Age);
    }

    ShowEmployeeSalary() {
        console.log("Employee Salary is : " + this.emp_Salary);
    }   

    Addition (num1 : number, num2 : number) {
        console.log("Addition of " + num1 + " and " + num2 + " is : " + (num1 + num2));
    }
}

const emp1 = new Employee("Sridhar", 25, 50000);
//emp1.ShowGreetings();
emp1.ShowEmployeeName();
emp1.ShowEmployeeAge();
emp1.ShowEmployeeSalary();
emp1.Addition(10, 20);  