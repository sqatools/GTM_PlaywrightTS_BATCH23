//Grand Parent class
class BankAccount{
AccountNumber:number
AccountBalance:number

constructor(AccNo:number,AccBal:number){
    this.AccountNumber=AccNo
    this.AccountBalance=AccBal

}

AccountBalance1(){

    console.log("Account balance is :", this.AccountBalance)
}
}
// Parent Class
class SavingAccount extends BankAccount{

    constructor(AccNo:number,AccBal:number){
        super(AccNo,AccBal)
      
}
AccountNumber1(){

    console.log("Account Number is :", this.AccountNumber)
}
Deposit(amount:number){
this.AccountBalance +=amount
console.log("Amount deposited",amount)

}


}
//child Class
class CurrentAccount extends SavingAccount{
constructor(AccNum: number, AccBal: number){
super(AccNum,AccBal)


}

Withdrawl(amount:number){
this.AccountBalance -= amount
console.log("amount withdrawl", amount)
    }


}

const currAcc = new CurrentAccount(552297656, 50000)
currAcc.AccountNumber1()
console.log("--------------------------")
currAcc.AccountBalance1()
console.log("--------------------------")
currAcc.Deposit(20000)
console.log("--------------------------")
currAcc.AccountBalance1()
console.log("--------------------------")
currAcc.Withdrawl(80000)
console.log("--------------------------")
currAcc.AccountBalance1()
