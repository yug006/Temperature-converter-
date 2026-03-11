const input= document.querySelector("#inputBox")
const btn = document.querySelector("#btn")
const ctof = document.querySelector("#cTOf")
const ftoc = document.querySelector("#fTOc")
const result = document.querySelector("#result")


btn.addEventListener("click",()=>{
    let value = Number(input.value);

if (ctof.checked) {



let Fahrenheit = ((value*9/5) + 32).toFixed(4) + "°F"


result.textContent = Fahrenheit 

    
}


else if(ftoc.checked){

let celsius =( (value - 32 ) * 5/9).toFixed(4) + "°C"


result.textContent = celsius

}



else{

result.textContent = "Enter the value"




}
})
