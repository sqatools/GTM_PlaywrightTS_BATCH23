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
// Parent class
class BankAccount {
    // declare Class properties 
    AccountNumber : number
    AccountBalance : number

    constructor(AccNumber:number,AccBalance:number){
        this.AccountNumber=AccNumber
        this.AccountBalance=AccBalance
    }

    ShowAccountBalance(){
        return this.AccountBalance;     
    }

}

// To set up inheritance between two classes, we have to use the `extend` keyword.

class savingAccount extends BankAccount{

    constructor(AccNumber1:number,AccBalance1:number){
        super(AccNumber1,AccBalance1)
        
    }

    Deposit(amount:number){
        this.AccountBalance+=amount // this.AccountBalance = this.AccountBalance + amount
        console.log("Amount credited :",amount)
    }

    Withdrawal(amount:number){
        this.AccountBalance-=amount
        console.log("Amount debited :",amount)
    }
}

var SavingAcc = new savingAccount(7878789797,10000)
console.log(SavingAcc.ShowAccountBalance())
console.log("--------------------")
SavingAcc.Deposit(20000)        
SavingAcc.Withdrawal(12000)