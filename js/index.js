let btnclick = document.getElementById("button");
let result = document.getElementById("result")

btnclick.addEventListener("click",()=>{
    let wkg = prompt("Enter your weight in kg")
    while(isNaN(wkg)){
         wkg = prompt("Enter your weight in kg")
    }
    while(wkg<=50){
         wkg = prompt("Enter your weight in kg")
    }
    while(wkg==""){
         wkg = prompt("Enter your weight in kg")
    }

    let hcm = prompt("Enter your height in cm")
    while(isNaN(hcm)){
         hcm = prompt("Enter your height in cm")
    }   
     while(hcm==""){
         hcm = prompt("Enter your height in cm")
    }
    let kgweight = Number(wkg)
    let cmheight = Number(hcm)
    let mheight = cmheight/100
    let bmi = kgweight/(mheight*mheight)
    console.log(bmi.toFixed(2))
    

    if(bmi<18.5){
          result.innerHTML =`${bmi.toFixed(2)} Under weight`
    }
    else if(bmi>18.5 && bmi<24.9){
          result.innerHTML =`${bmi.toFixed(2)} Normal weight`
    }
     else if(bmi>25 && bmi<29.9){
          result.innerHTML =`${bmi.toFixed(2)} Over weight`
    }
    else{
          result.innerHTML =`${bmi.toFixed(2)} or more`
    }

})