/*
let choices = document.querySelectorAll(".convert");
let output = document.querySelector("#outputValue");
let input = document.querySelector("#input");

btn.addEventListener("click",()=>{
   console.log("button clicked");
   let value = input.value;
   let farenhite = (value*(9/5))+32;
   output.innerText =   `output value is:${farenhite}`;
})
   

function printOutput(id){
   let value = input.value;
   if(id==="tocel"){
      let celsius = (value - 32) * 5 / 9;
      output.innerText = celsius;
   }else{
     let farenhite = (value*(9/5))+32;
     output.innerText = farenhite;
   }
}

choices.forEach((choice)=>{
   choice.addEventListener("click",()=>{
      const id = choice.getAttribute("id");
      printOutput(id);
   })
})

console.log("hi");
*/

let choices = document.querySelectorAll(".btn");
let output = document.querySelector("#outputValue");
let input = document.querySelector("#input");

function printOutput(id) {
  const value = parseFloat(input.value.trim());

  if (Number.isNaN(value)) {
    output.textContent = "Please enter a valid number";
    return;
  }

  if (id === "tocel") {
    // Fahrenheit → Celsius
    const celsius = (value - 32) * 5 / 9;
    output.textContent = `${celsius.toFixed(2)} °C`;
  } else if (id === "tofar") {
    // Celsius → Fahrenheit
    const fahrenheit = (value * 9 / 5) + 32;
    output.textContent = `${fahrenheit.toFixed(2)} °F`;
  }
}

choices.forEach(choice => {
  choice.addEventListener("click", () => {
    const id = choice.id;
    printOutput(id);
  });
});