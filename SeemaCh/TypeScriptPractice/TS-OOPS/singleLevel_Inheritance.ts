/*
1. In JavaScript, inheritance is an OOP (Object-Oriented Programming) concept 
where one class can acquire the properties and methods of another class.

2. JavaScript supports inheritance mainly through the 'extends' keyword and prototypes.

There are 5 common types of inheritance in JavaScript:

a. Single inheritance : When one child class inherits from one parent class.
b. Multilevel inheritance: When a class inherits from another child class, creating multiple levels of inheritance.
Ex: Grandparent Class < Parent Class < Child Class...Son can access methods from both Father and Grandfather.
c: Hierarchical inheritance: When multiple child classes inherit from the same parent class.
d. Multiple inheritance: When one child class inherits directly from two or more parent classes.
Important: JavaScript does not support multiple inheritance directly through classes.
Remember: The 'extends' keyword is used for class inheritance, 
and the 'super' keyword is used to access the parent class constructor or methods.

***A constructor is automatically invoked once for each object creation using new.
 Calling methods using that object does not invoke the constructor again.***
*/



class Parent{

name: string

constructor(name1:string){
    
    this.name= name1

    console.log("Parent class constructor is called")
}

ShowName(){
console.log("Name is ", this.name)

}

}

class child extends Parent{
age:number
constructor(name2:string,age:number){
    super(name2)
    this.age=age
    console.log("Child class constructor is called")
}

ShowAge(){

    console.log("Age is ", this.age)
}

}

const obj1 = new child("Seema", 30)
//const obj2 = new child("Prachi", 40)
obj1.ShowAge()
obj1.ShowName()
//obj2.ShowName()