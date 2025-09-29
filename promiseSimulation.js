let isFail=false;
let myPromise=new Promise( (resolve,reject) => {
    setTimeout(() => {if (!isFail) {resolve("Tải thành công");}
        else {reject("Tải thất bại");}
        
    }, 2000);
})

myPromise
.then(success => console.log(success))
.catch(error => console.log(error));
