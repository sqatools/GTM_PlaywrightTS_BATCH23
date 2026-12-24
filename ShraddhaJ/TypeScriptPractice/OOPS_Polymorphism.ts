/* polymophism : when one person is performing multiple tasks, then it is called polymorphism. There are two concepts in polymorphism:
1. Method overriding : when two classes are connected to each other via inheritance and both 
                       classes have the same method name, 
                       then the child method will override the parent class method. 
                       This concept is called method overriding. 

2. Method overloading : when one class has two methods with the same name but different parameters,
 then this concept is called method overloading. But in TypeScript, 
 overloading is not supported because the duplicate method name is not allowed. 

*/

class BankAccount{

    AccountNumber: number;
    AccountBalance: number;

    constructor(AccNumber: number, AccBalance: number)
    {
        this.AccountNumber = AccNumber;
        this.AccountBalance = AccBalance;
    }

    ShowAccountBalance (){
        console.log("parent")
           return this.AccountBalance
 }
    
}

class SavingAccount extends BankAccount {

    constructor( AccNum1:number,AccBal1:number){

        super(AccNum1,AccBal1)
    }

    DepositAmount(amount:number){

        return  this.AccountBalance += amount;
    }

    ShowAccountBalance(): any {
         super.ShowAccountBalance()
        console.log("Saving Account Balance :", this.AccountBalance)
       
        
    }
    


}


var objCurrentAcc = new SavingAccount(12345678,60000)

objCurrentAcc.ShowAccountBalance()
console.log(objCurrentAcc.DepositAmount(3000))
objCurrentAcc.ShowAccountBalance()
