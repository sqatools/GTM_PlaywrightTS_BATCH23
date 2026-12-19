

class Employee{

   emp_name: string
    emp_age : number
    emp_salary : number

    emp_address:"Pune, Viman Nagar"

}

function constructor(emp_name,emp_age,emp_salry) {
    this.emp_name=emp_name;
    this.emp_age=emp_age
    this.emp_salary=emp_salary
    this.ShowGreeting()
   
}

ShowGreeting(){

     console.log("Welcome to IT organization")
}

show_emplyoee_Name(){

    console.log("employee name :",this.emp_name)
}

show_emp_age(){

    console.log("employee name :",this.emp_name)
}

show_emp_salary(){

    console.log("employee name :",this.emp_name)
}

ShowEmployeeDetails(){
this.show_emplyoee_Name()
this.show_emp_age()
this.show_emp_salary()
console.log("Address of emp is :",this.emp_address)

}
const emp = new Employee("lokesh",35,50000)
emp.ShowEmployeeDetails()