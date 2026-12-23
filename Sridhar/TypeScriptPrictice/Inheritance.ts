/*
Inheritance - It is a mechanism in which one class acquires the properties and methods of another class.
Base Class - The class whose properties and methods are inherited by another class is called Base Class.
Derived Class - The class that inherits the properties and methods of another class is called Derived Class.    

1.Single Inheritance - When a class inherits the properties and methods of another class, it is called Single Inheritance.
2. Multiple Inheritance - When a class inherits the properties and methods of more than one class, it is called Multiple Inheritance.
3. Multilevel Inheritance - When a class inherits the properties and methods of another class, which in turn inherits the properties and methods of another class, it is called Multilevel Inheritance.
Class A(grand parent) -> Class B(parent) -> Class C(child)
4. Hierarchical Inheritance - When multiple classes inherit the properties and methods of a single class, it is called Hierarchical Inheritance.
*/

class BankAccount {
    accountNumber   : number
    AccountBalance : number

    constructor(accountNumber : number, AccountBalance : number){
        this.accountNumber = accountNumber
        this.AccountBalance = AccountBalance
    }
    ShowAccountBalance(){
        console.log("Account Number" , this.accountNumber)
        console.log("Account Balance" , this.AccountBalance)
    }
}

class SavingsAccount extends BankAccount{
    constructor(accountNumber1 : number, AccountBalance1 : number)
    {
        // calling the constructor of base class
        super(accountNumber1, AccountBalance1)
    }   

    Deposit(amount : number){
        this.AccountBalance += amount
        console.log("Amount Deposited Successfully", amount)
    }

    Withdraw(amount : number){  
        this.AccountBalance -= amount
        console.log("Amount Withdrawn Successfully", amount)
    }
}

const savingsAccount = new SavingsAccount(123456, 10000)
savingsAccount.ShowAccountBalance()
console.log("--------------------------------")
savingsAccount.Deposit(20000) 
console.log("--------------------------------")
savingsAccount.Withdraw(12000)    
console.log("--------------------------------")
savingsAccount.ShowAccountBalance()
console.log("--------------------------------")