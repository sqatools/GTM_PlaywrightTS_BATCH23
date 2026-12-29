/*
Data Encapsulation : data encapsulation means hiding the data to access the outside world and 
inding the data in one single unit. It's called data encapsulation. 

Data encapsulation can be achieved with access modifiers. 
There are 4 types of access modifiers. 
1. public : all the methods and variables declared as `public` will be accessible inside the class
            and outside of the class without any restriction. 

2. private : methods & variables are declared as private is only accessible inside the class. Cannot access 
             outside of the class, not even the child class. 

3. protected : methods and variables declared as `protected` are accessible inside the class as well as their 
              respective child class. Cannot access outside of the class. 

4. readonly : any method or variable declared as read-only is accessible everywhere, outside and inside 
              the class, but it is not modifiable. It means you cannot update the value inside or outside of the class. 

*/
// Parent class
class BankAccount {
    // declare Class properties 
    public AccountHolderName : string
    private AccountNumber : number
    protected AccountBalance : number
    readonly BranchName : string
    constructor(AccNumber: number, AccBalance: number, AccountOwner: string, BranchName: string) {
        // Initialize the class property through constructor parameters 
        this.AccountNumber = AccNumber
        this.AccountBalance = AccBalance
        this.AccountHolderName = AccountOwner
        this.BranchName = BranchName
    }

    ShowAccountBalance() {
        // Access class property inside the method. 
        console.log("Account Number :", this.AccountNumber)
        console.log("Account Balance :", this.AccountBalance)
    }
}

// To set up inheritance between two classes, we have to use the `extend` keyword. 
class SavingAccount extends BankAccount {
    constructor(AccNumber1: number, AccBalance1: number, owner: string, branch: string) {
        // The `super` keyword helps to initialize the parent class constructor inside the child class. 
        super(AccNumber1, AccBalance1, owner, branch)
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

const SavingAcc = new SavingAccount(7878789797, 10000, 'Rahul', "BOI Mumbai, BKC")
console.log("Public variable :", SavingAcc.AccountHolderName)
//console.log("Private variable :", SavingAcc.AccountNumber) // not accessible
//console.log("Protected variable :", SavingAcc.AccountBalance) // not accessible
console.log("Read only variable :", SavingAcc.BranchName)
//SavingAcc.BranchName = "Mumbai, Bandra" // readonly porperty can not change.