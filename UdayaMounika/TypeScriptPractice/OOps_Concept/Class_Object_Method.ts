class CarDetails{
    brandName:string;
    carPrice: number;
    carMileage: number;

    constructor(brandName:string, carPrice:number, carMileage:number){
        this.brandName = brandName;
        this.carPrice = carPrice;
        this.carMileage = carMileage;
         
        
    }
    showCarDetails(){
        console.log("Brand Name:", this.brandName);
        console.log("Car Price:", this.carPrice);
        console.log("Car Mileage:", this.carMileage);
    }
   
}
const details = new CarDetails("BMW", 5000000, 20);
details.showCarDetails();
