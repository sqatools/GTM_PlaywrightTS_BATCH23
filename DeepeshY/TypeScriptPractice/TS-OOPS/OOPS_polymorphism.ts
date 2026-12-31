/* polymophism : when one person is performing multiple tasks, then it is called polymorphism. There are two concepts in polymorphism:
1. Method overriding : when two classes are connected to each other via inheritance and both 
                       classes have the same method name, 
                       then the child method will override the parent class method. 
                       This concept is called method overriding. 

2. Method overloading : when one class has two methods with the same name but different parameters,
 then this concept is called method overloading. But in TypeScript, 
 overloading is not supported because the dcuplicate method name is not allowed. 

*/


class BankAccount {
    // declare Class properties 
    AccountNumber : number
    AccountBalance : number
    constructor(AccNumber: number, AccBalance: number) {
        // Initialize the class property through constructor parameters 
        this.AccountNumber = AccNumber
        this.AccountBalance = AccBalance
    }

    ShowAccountBalance() {
        // Access class property inside the method. 
        console.log("Account Number :", this.AccountNumber)
        console.log("Account BankAccount Balance :", this.AccountBalance)
    }
}

// To set up inheritance between two classes, we have to use the `extend` keyword. 
class SavingAccount extends BankAccount {
    constructor(AccNumber1: number, AccBalance1: number) {
        // The `super` keyword helps to initialize the parent class constructor inside the child class. 
        super(AccNumber1, AccBalance1)
    }

    Deposit(amount: number) {
        this.AccountBalance += amount // this.AccountBalance = this.AccountBalance + amount
        console.log("Amount credited :", amount)
    }

    Withdrawal(amount: number) {
        this.AccountBalance -= amount
        console.log("Amount debited :", amount)
    }

    ShowAccountBalance() {
        // Access class property inside the method. 
        console.log("Account Number :", this.AccountNumber)
        console.log("Saving Account Balance :", this.AccountBalance)
    }

    // // method overloading
    // Addition(n1: number, n2: number, n3: number) {
    //     console.log("Addition output :", n1+n2+n3)
    // }

    // Addition(m1: number, m2:number) {
    //     console.log("Addition output :", m1+m2)
    // }

}


const obj = new SavingAccount(555665655665, 57000)
obj.ShowAccountBalance()
console.log("------------------------")
obj.Deposit(10000)
console.log("------------------------")
obj.ShowAccountBalance()
console.log("------------------------")
obj.Withdrawal(15000)
console.log("-------------------------")
console.log("------------------------")
obj.ShowAccountBalance()
