//interface : in the interface, we declare all the methods and variables, but we don't implement them. 
// We will implement the methods and variables in the child class of the interface. 
// -> This is a pure abstract class. It shows only overview information. don't show internal design and implimentation.

interface BankAccount {
balance: number
deposite(amount:number): void
withdrawl(amount:number): void
}

class SavingAccount{
SimpleInterest(amount:number,rate:number,time:number){
var SI=(amount*rate*time)/100
console.log("Totle amount :",amount)
console.log("Interset rate :",rate)
console.log("time :",time)
console.log("Interst amount :",SI)
return SI
}

}

class CurrentAccount extends SavingAccount implements BankAccount{
balance: number
constructor(balance: number){

    super()
    this.balance= balance
}

showbalance(){
    console.log("current balance :",this.balance)

}

deposite(amount:number): void{

    this.balance += amount
    console.log("Total amount credited in account :",amount)

}

withdrawl(amount:number): void{
this.balance -= amount
console.log("Total deposite amount :",amount)

}

}

const obj = new CurrentAccount(6000)
obj.deposite(1000)
console.log("--------------")
obj.showbalance()
console.log("-----")
obj.withdrawl(3000)
console.log("--------")
obj.showbalance()



