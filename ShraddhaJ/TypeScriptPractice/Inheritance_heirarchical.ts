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


class currentAccount extends BankAccount{
    constructor(AccNumber1:number,AccBalance1:number){
        super(AccNumber1,AccBalance1)
    }

    CurrentDeposit(amount:number){
        this.AccountBalance+=amount // this.AccountBalance = this.AccountBalance + amount
        console.log("Amount credited :",amount)
    }
    CurrentWithdrawal(amount:number){
        this.AccountBalance-=amount
        console.log("Amount debited:",amount)
    }
}

var SavingAcc = new savingAccount(7878789797,10000)
console.log(SavingAcc.ShowAccountBalance())
console.log("--------------------")
SavingAcc.Deposit(20000)
console.log(SavingAcc.ShowAccountBalance())        
SavingAcc.Withdrawal(12000)
console.log(SavingAcc.ShowAccountBalance())

var CurrentAcc=new currentAccount(123456777,90000)
console.log(CurrentAcc.ShowAccountBalance())
CurrentAcc.CurrentDeposit(50000)
console.log(CurrentAcc.ShowAccountBalance())
CurrentAcc.CurrentWithdrawal(30000)
console.log(CurrentAcc.ShowAccountBalance())