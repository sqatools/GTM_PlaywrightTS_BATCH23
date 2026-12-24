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


class mycar{

    color:string;
    brand:string;
    mileage:number;
    city:string;

    constructor( color:string,brand:string,mileage:number)
    {

      this.brand= brand;
      this.color=color;
      this.mileage=mileage;
      this.city="pune"

    }

    showBrandName(brand:string){

       return this.brand=brand
    }

    showColor(color:string)
    {
        return this.color=color
    }

    showmileage(mileage:number){

        return this.mileage=mileage

    }

    showalldetails(brand:string,color:string,mileage:number){
        this.showBrandName(brand);
        this.showColor(color);
        this.showmileage(mileage);
        return this;
    }



}

var objcar = new mycar("black","fortuner",100);

console.log(objcar)
console.log(objcar.showBrandName("lexus"))
console.log(objcar.showalldetails("green","tatapunch",200))