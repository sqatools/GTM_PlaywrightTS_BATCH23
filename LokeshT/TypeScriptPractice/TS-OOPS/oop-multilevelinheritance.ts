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
constructor(AccNum:number,AccBl:number){
    super(AccNum,AccBl)
}

withdrawal(amount :number){
    this.AccountBalance-=amount
    console.log("Account debited :",amount)

}

}
const CurrntAcc =new CurrentAccount(675433455,2000)
CurrntAcc.ShowAccountBalance
console.log("-------------")
CurrntAcc.Deposit(1000)
console.log("-------------")
CurrntAcc.ShowAccountBalance
console.log("-------------")
CurrntAcc.withdrawal(500)
console.log("-------------")
CurrntAcc.ShowAccountBalance

