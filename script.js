const inputEl = document.getElementById("input");
const errorEl = document.getElementById("error");
const resultEl = document.getElementById("result");

let errorTime;
let resultTime;


function updateResult(){
    if(inputEl.value <= 0 || isNaN(inputEl.value))
    {
        errorEl.innerText = "Please Enter a Valid Number!"
        clearTimeout(errorTime);
        errorTime = setTimeout(() => {
            errorEl.innerText = "";
            inputEl.value = "";
        },4000);
    }else {
       resultEl.innerText = (Number(input.value) / 2.2).toFixed(2); //
       
       clearTimeout(resultTime);
       resultTime = setTimeout(() => {
        resultEl.innerText = "";
        input.value = "";
       },9000);
    }
}


inputEl.addEventListener("input",updateResult);