/*
1. Single inheritance : When one class inherits the property of another class, that is called single inheritance. 
             class A(parent class) -> class B (child class)

2. Multi-level inheritance : when multiple classes are connected to each other in a sequence, then it is called multi-level inheritance.
            class A (grand parent class) -> class B (parent class) -> class C (child class)

3. Multiple inheritance : when a class can inherit properties from multiple classes, it is called multiple inheritance.
           class A ->  class B , interface C -> class B

4. Hierarchical inheritance : when multiple classes inherit properties from a single class, it is called hierarchical inheritance.
         class A (parent) -> class B (child1) , class A(parent) -> class C(child2)
*/
// interface : in the interface, we declare all the methods and variables, but we don't implement them. 
// We will implement the methods and variables in the child class of the interface. 
// -> This is a pure abstract class. It shows only overview information. don't show internal design and implimentation.


// Multiple inheritance
interface BankAccount {
    balance: number
    deposit(amount: number) : void
    withdrawl(amount: number): void

}

// To set up inheritance between two classes, we have to use the `extend` keyword. 
interface SavingAccount {
    SimpleInterest(amount: number, rate: number, time: number): void

}

// The `extends` keyword helps us to connect two classes using inheritance. 
// 'implements' keyword help to connect the class with the interface. 

class CurrentAccount implements SavingAccount, BankAccount {
    balance: number
    constructor(balance: number) {
        this.balance = balance
    }
    

    SimpleInterest(amount: number, rate: number, time: number): void {
        var SI = (amount*rate*time)/100
        console.log("Total amount :", amount)
        console.log("Rate Interest :", rate)
        console.log("Total time in years :", time)
        console.log("Interest Amount :", SI)
    }

    showBalance() {
        console.log("Current Balance :", this.balance)
        //return this.balance
    }

    deposit(amount: number): void {
        this.balance += amount
        console.log("Amount credited in account :", amount)
    }

    withdrawl(amount: number): void {
        this.balance -= amount
        console.log("Amount debited from account :", amount)
    }
}


const obj = new CurrentAccount(60000)
obj.deposit(5000)
console.log("------------------------")
obj.showBalance()
console.log("------------------------")
obj.withdrawl(15000)
console.log("------------------------")
obj.showBalance()

