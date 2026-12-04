const nameInbut = document.querySelector("#name");
const ageInbut = document.querySelector("#age");
const btnInbut = document.querySelector("#btn");

btnInbut.addEventListener("click",()=>{
    [nameInbut,ageInbut].forEach((input) => {
        if(input.value.trim()===""){
            input.classList.add("error");
        }else{
            input.classList.remove("error");
        }
    })
});

[nameInbut,ageInbut].forEach((input) => {
    input.addEventListener("input",()=>{
        if(input.value.trim()!==""){
            input.classList.remove("error");
        }
    })
});
