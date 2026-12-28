class BankAccount{
public AccountHolderName:String
private AccountNumber:number
protected AccountBalance:number
readonly BranchName:String
constructor(AccNumber:number,AccBalance:number,AccountOwner:String,BranchName:String){
this.AccountNumber=AccNumber
this.AccountBalance=AccBalance
this.AccountHolderName=AccountOwner
this.BranchName=BranchName

}
ShowAccountBalance(){
console.log("Account number :",this.AccountNumber)
console.log("AccountBalance :",this.AccountBalance)
}

}

class SavingAccount extends BankAccount{
constructor(AccNumber1: number, AccBalance1: number, owner: string, branch: string){

    super(AccNumber1,AccBalance1,owner,branch)

}
Deposite(amount:number){
this.AccountBalance+=amount
console.log("Amount credited :",amount)

}
Withdrawal(amount:number){
this.AccountBalance-=amount
console.log("Account debited :",amount)
const SavingAcc = new SavingAccount(7878789797, 10000, 'Rahul', "BOI Mumbai, BKC")
console.log("Public variable :", SavingAcc.AccountHolderName)
console.log("Read only variable :", SavingAcc.BranchName)




}

}