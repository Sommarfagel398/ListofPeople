const hello = new Promise((resolve,reject)=>{
    let success = true;
    if(success){
        setTimeout(()=>{
            resolve("Task 1 is completed");
        },4000);
    }else{
        reject("Task 1 failed");
    }
})

const hello1 = new Promise((resolve,reject)=>{
    let success = true;
    if(success){
        setTimeout(()=>{
            resolve("Task 2 is completed");
        },5000);
    }else{
        reject("Task 2 failed");
    }
})

const hello3 = new Promise((resolve,reject)=>{
    let success = true;
    if(success){
        setTimeout(()=>{
            resolve("I LOVE YOU");
        },3000);
    }else{
        reject("Task 3 failed");
    }
})

Promise.race([hello,hello1,hello3])
.then(resolve=>console.log(resolve))
.catch(error=>console.log(error));