class BankAccount{
AccountNumber:number
AccountBalance:number

constructor(AccNumber1:number,AccBalance1:number){

this.AccountNumber=AccNumber1;
this.AccountBalance=AccBalance1
}

ShowAccountBalance(){
    return this.AccountBalance


}

}

class SavingAccount extends BankAccount{

constructor(AccNumber2:number,AccBalance2:number){
          super(AccNumber2,AccBalance2)
}

DepositAmount(amount:number){

    return this.AccountBalance+= amount
}

}

class CurrentAccount extends SavingAccount{

    constructor(AccNumb3:number,AccountBalance3:number)
    {
        super(AccNumb3, AccountBalance3)
    }

    WithdrawlAmount(amount:number){

      return (this.AccountBalance -= amount) 
       

    }
}

var CurrAcc = new CurrentAccount(12345678,60000)
console.log(CurrAcc.ShowAccountBalance())
console.log(CurrAcc.DepositAmount(40000))
console.log(CurrAcc.ShowAccountBalance())
console.log(CurrAcc.WithdrawlAmount(50000));
console.log(CurrAcc.ShowAccountBalance())