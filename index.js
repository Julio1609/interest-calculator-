function calculate() {
    
const principalInput = document.getElementById("pricipal");
const rateInput = document.getElementById("rate");
const yearInput= document.getElementById("years");
const totalamount = document.getElementById("total-amount");


let principal = Number(principalInput.value);
let rate = Number(rateInput.value / 100);
let year = Number(yearInput.value);

const result = principal * Math.pow ((1 + rate/ 1),1 * year);

totalamount.textContent = result.toLocaleString(undefined, {style: "currency", currency: "USD"});

}