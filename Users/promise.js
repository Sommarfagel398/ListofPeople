const promise1 = new Promise(resolve =>{
    setTimeout(()=>{
        resolve("Task 1");
    }, 3000);
})
const promsie2 = new Promise(resolve=>{
    setTimeout(()=>{
        resolve("Task2");
    },5000);
})
const promise3 = new Promise(resolve=>{
    setTimeout(()=>{
        resolve("Task 3");
    },1000)
})

Promise.race([[promise1,promsie2,promise3]])
.then(result=> console.log(result))
.catch(error=>console.log(error));


