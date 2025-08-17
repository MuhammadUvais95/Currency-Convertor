const dropList = document.querySelectorAll(".drop-list select");
const getButton = document.querySelector("form button");
const fromCurrency = document.querySelector(".from select");
const toCurrency = document.querySelector(".to select");



for( let i = 0; i < dropList.length; i++) {
    // console.log(country_code);
    for( currency_code in country_code) {
        console.log(currency_code);

        // selecting SAR by default From currency and INR as To currency

        let selected;
        if(i == 0){
            selected = currency_code == "SAR" ? "selected" : "";
        } else if (i == 1){
             selected = currency_code == "INR" ? "selected" : "";


        }
        // creating option tag with passing currency code as a text and value
        let optionTag = `<option value="${currency_code}" ${selected} > ${currency_code} </option>`;
        // inserting option tag inside select tag
        dropList[i].insertAdjacentHTML("beforeend", optionTag);
    }
    dropList[i].addEventListener("change", (e) => {
        loadFlag(e.target); // calling loading with passing target element as an argument
    });
}

function loadFlag(element) {
    for(code in country_code){
        if(code == element.value) {    // if currency code of country list is equal to option value   
            let imgTag = element.parentElement.querySelector("img");  // selecting the img tag of particular drop list

            // passing country code of selected currency code in a img url
            imgTag.src = `https://flagsapi.com/${country_code[code]}/flat/64.png`;

        }
    }
}

window.addEventListener("load", () => {
    getExchangeRate();
});

getButton.addEventListener("click", (e) => {
    e.preventDefault();  // preventing from form submitting by default
    getExchangeRate();
});


const exchangeIcon = document.querySelector(".drop-list .icon");
exchangeIcon.addEventListener("click", () => {
    let tempCode = fromCurrency.value; // temporary currency code of From drop list
    fromCurrency.value = toCurrency.value;  // passing of toCurrency code to fromCurrency code
    toCurrency.value = tempCode;  // passing the tempCode to the toCurrency code
    loadFlag(fromCurrency);  // changing the flags of country code
    loadFlag(toCurrency);     // changing the flags of country code
    getExchangeRate();
})

function getExchangeRate() {
    const amount = document.querySelector(".amount input");
    let exchangeRateTxt = document.querySelector(".exchange-rate")
    let amountVal = amount.value;
    // if user do not enter any value or enter 0 then it will set its value as 1 automatically.
    if(amountVal == ""  || amountVal == "0") {
        amount.value = "1";
        amountVal = 1;
    }

    exchangeRateTxt.innerText = "Getting exchange rate...";
    let url = `https://v6.exchangerate-api.com/v6/2fcb28dbe33048482fb0eac7/latest/${fromCurrency.value}`;

    // fetching api response and returning it with parsing into js obj and in another then method receiving that obj

    fetch(url).then(response => response.json()).then(result => {
        let exchangeRate = result.conversion_rates[toCurrency.value];
        let totalExchangeRate =(amountVal * exchangeRate).toFixed(2);
        exchangeRateTxt.innerText = `${amountVal} ${fromCurrency.value} = ${totalExchangeRate} ${toCurrency.value}`;

    }).catch(() => {  // if user is offline or any other error occured while fetching the data then catch function will run
        exchangeRateTxt.innerText = "Something went wrong";
    });
}