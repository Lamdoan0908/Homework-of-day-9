const changeName=document.getElementsByClassName("name");
for(let i=0; i<changeName.length; i++){
changeName[i].textContent = "Thanh Lam";
changeName[i].style.color = "red";}

const changeDate=document.getElementsByClassName("date")
for(let i=0;i<changeDate.length;i++){
    changeDate[i].style.color ="purple";
}

const changeJob=document.getElementsByClassName("job")
for(let i=0;i<changeJob.length;i++){
    changeJob[i].style.color="black";
}

const changeFuture=document.getElementsByClassName("future")
for(let i=0;i<changeFuture.length;i++){
    changeFuture[i].style.color="pink";
}
