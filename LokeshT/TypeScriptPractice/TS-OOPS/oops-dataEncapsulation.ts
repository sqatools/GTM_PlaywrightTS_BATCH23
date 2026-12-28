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

}