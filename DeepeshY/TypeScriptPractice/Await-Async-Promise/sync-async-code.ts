// synchronous : When we perform a series of events in one sequence, that is called a synchronization. 

console.log("step1")
console.log("step2")
console.log("Step3")

console.log("---------------------------")
// Asynchronous : When we perform these events in a parallel manner, then it is called async behavior or synchronization. 

console.log("task1")
setTimeout(()=> {
    console.log("task2")
}, 2000)
console.log("task3")


console.log("----------------------------")
// Promise, (Accept,  Pending, Reject)
// async, await  

async function orderPizza(kind: string) : Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(`${kind} pizza`), 50);
    });
}

const ticket = orderPizza("Cheese");
console.log(ticket)

const pizza = await ticket;
console.log(pizza)