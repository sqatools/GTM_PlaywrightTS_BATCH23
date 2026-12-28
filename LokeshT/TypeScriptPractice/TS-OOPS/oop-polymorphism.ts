class BankAccount{
AccountNumber :number
AccountBalance :number
constructor(AccountNumber:number,AccountBalance:number){
this.AccountNumber=AccountNumber
this.AccountBalance=AccountBalance

}

ShowAccountBalance(){
console.log("Account number :",this.AccountNumber)
console.log("Account Balance :",this.AccountBalance)

}
}
class SavingAccount extends BankAccount{
constructor(AccNumber1:number,AccBalance1:number){

    super(AccNumber1,AccBalance1)
}

Deposite(amount:number){
this.AccountBalance += amount
console.log("Deposite amount :",amount)

}
Withdrawal(amount:number){
this.AccountBalance -= amount
console.log(" Withdrawal amount :",amount)
}

ShowAccountBalance() {
console.log("Account number :",this.AccountNumber)
console.log("Debited amount :",this.AccountBalance)
}

}
const obj =new SavingAccount(555665655665, 57000)
obj.ShowAccountBalance()
console.log("---------------")
obj.Deposite(1000)
console.log("---------------")
obj.Withdrawal(1500)
console.log("----------------")
obj.ShowAccountBalance()