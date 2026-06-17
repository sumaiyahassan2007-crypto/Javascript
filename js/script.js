// ======1st screen=====
let firstScreenName = document.getElementById("firstScreenName")
let firstScreenPassword = document.getElementById("firstScreenPassword")
let firstScreenErrornum = document.getElementById("firstScreenErrornum")
let firstScreenErrorPIN = document.getElementById("firstScreenErrorPIN")
let firstScreenBtn = document.getElementById("firstScreenBtn")
let firstscreen = document.getElementById("firstscreen")
let scdsreen = document.getElementById("scdsreen")



firstScreenBtn.addEventListener("click", () => {
    if (firstScreenName.value=="") {
        firstScreenErrornum.removeAttribute("hidden")
    } 
    if (firstScreenPassword.value=="") {
        firstScreenErrorPIN.removeAttribute("hidden")
    }
    else {
        scdsreen.removeAttribute("hidden")
        firstscreen.style.display="none"
    }
})

// ======1st screen=====


// ======2nd screen=====
// let totalAmmountBtn =document.getElementById("totalAmmountBtn")
let totalAmmount =100000
// let addMoneyInput =document.getElementById("addMoneyInput")
// // let addMoneyBtn =document.getElementById("addMoneyBtn")
// let cashOutInput =document.getElementById("cashOutInput")
// let cashOutBtn =document.getElementById("cashOutBtn")


function addMoneyBtn() {
    let addMoneyInput = Number(document.getElementById("addMoneyInput").value);

    if (addMoneyInput >0) {
        totalAmmount += addMoneyInput;
        document.getElementById("totalAmmount").innerText = totalAmmount;
        alert(`${addMoneyInput} added successfully`);
    } else {
       
    }

} 

function cashOutBtn() {
    let cashOutInput = Number(document.getElementById("cashOutInput").value);

    if (cashOutInput > 0 && cashOutInput <= totalAmmount) {
        totalAmmount -= cashOutInput;
        document.getElementById("totalAmmount").innerText = totalAmmount;
    } else {
        alert("Insufficient balance");
    }
}
// ======2nd screen=====