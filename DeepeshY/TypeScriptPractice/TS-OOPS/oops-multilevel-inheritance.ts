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

//Multi-level inheritance
// Parent class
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
        console.log("Account Balance :", this.AccountBalance)
    }
}

// To set up inheritance between two classes, we have to use the `extend` keyword. 
class SavingAccount extends BankAccount {
    constructor(AccNumber1: number, AccBalance1: number) {
        // The `super` keyword helps to initialize the parent class constructor inside the child class. 
        super(AccNumber1, AccBalance1)
    }

    Deposit(amount: number) {
        this.AccountBalance += amount
        console.log("Amount credited :", amount)
    }

}

class CurrentAccount extends SavingAccount {
    constructor(AccNum: number, AccBal: number)  {
        super(AccNum, AccBal)    
    }

    withdrawal(amount: number) {
        this.AccountBalance -= amount
        console.log("Amount debited :", amount)
    }
}


const CurrntAcc = new CurrentAccount(556565655, 50000)
CurrntAcc.ShowAccountBalance()

console.log("-----------------")
CurrntAcc.Deposit(60000)

console.log("-----------------")
CurrntAcc.ShowAccountBalance()

console.log("-----------------")
CurrntAcc.withdrawal(30000)


console.log("-----------------")
CurrntAcc.ShowAccountBalance()