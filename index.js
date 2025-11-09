const form = document.querySelector("#data-side");
const form2 = document.querySelector("#success");
const nameValue = document.querySelector("#input-name");
const cardNumberValue = document.querySelector("#input-card-no");
const monthValue = document.querySelector("#mm-input");
const yearValue = document.querySelector("#yy-input");
const cvcValue = document.querySelector("#input-cvc");

const cardNoDisplay = document.querySelector(".front-card-no");
const expireDisplay = document.querySelector(".expire-no");
const nameDisplay = document.querySelector(".name");
const cvcDisplay = document.querySelector(".cvv-no");

const cvcErrorDisplay = document.querySelector("#cvc-error");
const cardErrorDisplay = document.querySelector("#card-error");
const nameErrorDisplay = document.querySelector("#name-error");
const dateErrorDisplay = document.querySelector("#date-error");

const btn = document.querySelector(".btn");
const btn2 = document.querySelector(".btn2");


form.addEventListener("submit", (e) => {
    e.preventDefault();

    getValidInputs();
})


function getValidInputs() {
    const getNameValue = nameValue.value.toUpperCase().trim();
    const getcardNumberValue = cardNumberValue.value;
    const getmonthValue = monthValue.value;
    const getyearValue = yearValue.value;
    const getcvcValue = cvcValue.value;
    const emptyValue = "";

    if (
        getNameValue === emptyValue
        || getcardNumberValue === emptyValue
        || getmonthValue === emptyValue
        || getyearValue === emptyValue
        || getcvcValue === emptyValue
    ) {
        nameErrorDisplay.textContent = "Please enter your card name";
        cardErrorDisplay.textContent = "Please enter your card number";
        dateErrorDisplay.textContent = "Please enter card expiring date";
        cvcErrorDisplay.textContent = "Please enter your cvv";

        nameValue.style.border = "solid 2px hsl(0, 100%, 66%)";
        cardNumberValue.style.border = "solid 2px hsl(0, 100%, 66%)";
        monthValue.style.border = "solid 2px hsl(0, 100%, 66%)";
        yearValue.style.border = "solid 2px hsl(0, 100%, 66%)";
        cvcValue.style.border = "solid 2px hsl(0, 100%, 66%)";
    } else if (
        getNameValue !== emptyValue
        && !isNaN(getNameValue)
        || getcardNumberValue !== emptyValue
        && isNaN(getcardNumberValue)
        && getcardNumberValue.length <= 18 || getcardNumberValue.length >= 20
        || getmonthValue !== emptyValue
        && isNaN(getmonthValue)
        && getmonthValue.length < 2 || getmonthValue.length > 2 || getmonthValue.length !== 2
        || getmonthValue > 12
        || getyearValue !== emptyValue
        && isNaN(getyearValue)
        && getyearValue.length < 4 || getyearValue.length > 4 || getyearValue.length !== 4
        || getyearValue > 2025
        || getcvcValue !== emptyValue
        && isNaN(getcvcValue)
        && getcvcValue.length < 3 || getcvcValue.length > 3 || getcvcValue.length !== 3
    ) {
        nameErrorDisplay.textContent = "Please enter only characters";
        cardErrorDisplay.textContent = "Please check the nunbers";
        dateErrorDisplay.textContent = "Please make sure it is numbers";
        cvcErrorDisplay.textContent = "Please enter cvv";

        console.log("hi");

        nameValue.style.border = "solid 2px hsl(0, 100%, 66%)";
        cardNumberValue.style.border = "solid 2px hsl(0, 100%, 66%)";
        monthValue.style.border = "solid 2px hsl(0, 100%, 66%)";
        yearValue.style.border = "solid 2px hsl(0, 100%, 66%)";
        cvcValue.style.border = "solid 2px hsl(0, 100%, 66%)";
    }
    else if (
        getNameValue !== emptyValue
        && isNaN(getNameValue)
        || getcardNumberValue !== emptyValue
        && !isNaN(getcardNumberValue)
        && getcardNumberValue.length === 19
        || getmonthValue !== emptyValue
        && !isNaN(getmonthValue)
        && getmonthValue.length === 2
        || getyearValue !== emptyValue
        && !isNaN(getyearValue)
        && getyearValue.length === 4
        || getcvcValue !== emptyValue
        && !isNaN(getcvcValue)
        && getcvcValue.length === 3
    ) {
        nameErrorDisplay.textContent = emptyValue;
        cardErrorDisplay.textContent = emptyValue;
        dateErrorDisplay.textContent = emptyValue;
        cvcErrorDisplay.textContent = emptyValue;

        nameValue.style.border = "solid 2px hsla(135, 84%, 52%, 1.00)";
        cardNumberValue.style.border = "solid 2px hsla(135, 84%, 52%, 1.00)";
        monthValue.style.border = "solid 2px hsla(135, 84%, 52%, 1.00)";
        yearValue.style.border = "solid 2px hsla(135, 84%, 52%, 1.00)";
        cvcValue.style.border = "solid 2px hsla(135, 84%, 52%, 1.00)";

        nameDisplay.textContent = getNameValue;
        cardNoDisplay.textContent = getcardNumberValue;
        expireDisplay.textContent = getmonthValue + "/" + getyearValue;
        cvcDisplay.textContent = getcvcValue;

        function state() {
            form.style.display = "none";
            form2.style.display = "block";
        }
        state();
    }
}
