// I meter = 3.281ft; I litre = 0.264 gallons; 1kg = 2.264pounds;

const meterFtEl = document.getElementById("meter-feet")
const volLitEl = document.getElementById("vol-lit")
const kgLbEl = document.getElementById("kg-lb")
const convertButton = document.getElementById("convert")
const numberToConvertEl= document.getElementById("number-to-convert")
convertButton.disabled=true

let numberToConvert, meters, feet, litres, gallons, kilograms


numberToConvertEl.addEventListener("input", function()
{
    if(numberToConvertEl.value === "" || isNaN(Number(numberToConvertEl.value)))
    {
        convertButton.disabled = true
    }
    else{
        convertButton.disabled = false
    }
})

convertButton.addEventListener("click", function()
{
    numberToConvert = Number(numberToConvertEl.value)
    console.log(numberToConvert)
    feet = 3.281*numberToConvert
    meters = numberToConvert/3.281
    gallons = 0.264*numberToConvert
    litres = numberToConvert/0.264
    pounds = numberToConvert * 2.204
    kilograms = numberToConvert/2.204
    showConversion()

})

function showConversion()
{
    meterFtEl.textContent = `${numberToConvert} meters = ${feet.toFixed(3)} feet | ${numberToConvert} feet = ${meters.toFixed(3)} meters`
    volLitEl.textContent = `${numberToConvert} litres = ${gallons.toFixed(3)} gallons| ${numberToConvert} gallon = ${litres.toFixed(3)} litres`
    kgLbEl.textContent = `${numberToConvert} Kilos = ${pounds.toFixed(3)} pounds | ${numberToConvert} pounds = ${kilograms.toFixed(3)} kilos`
}



