// asyn/await in try catch block
function fetchuser(id:number): Promise<{id:number; name:string}>{  //using try catch as well as async await
    return new Promise((resolve,reject) =>{
    setTimeout(()=>{
        if(id==1){
            resolve({id:1, name:"DIvika"});
        }
        else{
            reject("User not found while fetching");
        }

    },2000)
    });
}
async function loaduser(id:number){
    try{
        let a = await fetchuser(id);
        console.log("User found whose id and name are",a);
    }
    catch(err:unknown){
        if(err instanceof Error){
            console.error("error is ",err.message);
        }
        else{
            console.log("unexpected error occurred");
        }
    }
}
//loaduser(1);
loaduser(2);


//unhandeled promoise - using.then and .catch to make user know weather his request is resolved or rejected
function checkresult() : Promise<string>{
    return new Promise((resolve,reject) => {
        console.log("Check your result");
        setTimeout(()=>{
            let p = false;
            if(p){
                resolve("results are published");
            }
            else{
                reject("result not published");
            }
        },4000);
    }); 
}
checkresult()
    .then((msg)=>{
        console.log(msg);
    })
    .catch((err)=>{
        console.log(err);
    });

// Error boundary in react - if any compenent fails in react whole system can get collapse
// error boundary is used to catch error in child component and show fallback UI if error occurs