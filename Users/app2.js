const promise = new Promise((resolve, reject)=>{
    let driver = true;
    if(driver){
        setTimeout(()=>{
            resolve("Driver has arrive");
        }, 3000)
    }else{
        setTimeout(()=>{
            reject("Driver decilined");
        },3000)
    }
});

promise
.then(resolve=>alert(resolve))
.catch(error =>(error));