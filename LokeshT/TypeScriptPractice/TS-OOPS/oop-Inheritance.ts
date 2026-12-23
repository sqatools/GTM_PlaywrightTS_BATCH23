
class BankAcount{

AccountNumber :number
AccountBalance : number

constructor(Accnumber:number,Accbalance :number){
 this.AccountNumber= Accnumber
 this.AccountBalance= Accbalance
}
ShowAccountBalance(){
console.log("Account number is :",this.AccountNumber)
console.log("Account balance is :",this.AccountBalance)
}

}

class SavingAccount extends BankAcount{
constructor(AccountNumber1:number,AccountBalance1:number){

    super(AccountNumber1,AccountBalance1)
}

Deposite(amount:number){
this.AccountBalance+=amount
console.log("Account credited:", amount)
}
 Withdrawal(amount:number){
    this.AccountBalance-=amount
    console.log("Account debited :",amount)
 }

}

const SavingAcc = new SavingAccount(8180917228,50000)
SavingAcc.ShowAccountBalance()
console.log("------------")
SavingAcc.Deposite(20000)
console.log("------------")
SavingAcc.Withdrawal(1000)
console.log("------------")
SavingAcc.ShowAccountBalance()

