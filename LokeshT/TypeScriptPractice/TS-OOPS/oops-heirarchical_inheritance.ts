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
// Hierarchical inheritance 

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
        console.log("-----------Welcome To Saving Account ------------------")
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

}


class CurrentAccount extends BankAccount {
    constructor(AccNumber1: number, AccBalance1: number) {
        console.log("-----------Welcome To Current Account ------------------")
        // The `super` keyword helps to initialize the parent class constructor inside the child class. 
        super(AccNumber1, AccBalance1)
    }

    CurrentDeposit(amount: number) {
        this.AccountBalance += amount // this.AccountBalance = this.AccountBalance + amount
        console.log("Amount credited :", amount)
    }

    CurrentWithdrawal(amount: number) {
        this.AccountBalance -= amount
        console.log("Amount debited :", amount)
    }

}

const SavingAcc = new SavingAccount(7878789797, 10000)
SavingAcc.ShowAccountBalance()
console.log("--------------------")
SavingAcc.Deposit(20000)

console.log("--------------------")
SavingAcc.ShowAccountBalance()

console.log("--------------------")
SavingAcc.Withdrawal(12000)

console.log("--------------------")
SavingAcc.ShowAccountBalance()


console.log("##################################################")
const CurrentAcc = new CurrentAccount(9999997878, 100000)
CurrentAcc.CurrentDeposit(50000)
console.log("-----------------")
CurrentAcc.ShowAccountBalance()

console.log("-----------------")
CurrentAcc.CurrentWithdrawal(25000)

console.log("-----------------")
CurrentAcc.ShowAccountBalance()
 