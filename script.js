
const tmp = document.querySelector('#tmp')
const tmpBtn = tmp.querySelector('button')
const wgt = document.querySelector('#wgt')
const wgtBtn = wgt.querySelector('button')
const dst = document.querySelector('#dst')
const dstBtn = dst.querySelector('button')


let celsius = document.getElementById('celsius')
let fahrenheit = document.getElementById('fahrenheit')
let kilograms = document.getElementById('kilograms')
let pounds = document.getElementById('pounds')
let kilometers = document.getElementById('kilometers')
let miles = document.getElementById('miles')

const goHome = document.getElementById('go-home')

document.addEventListener('DOMContentLoaded', () => {
    tmpBtn.addEventListener('click', () => {
        if (celsius.value !== "") {
            celsius.style = ""
            fahrenheit.value = celsiusToFahrenheit(celsius.value)
        } else {
            celsius.style = "border: 1px solid red"
            celsius.placeholder = "Please enter the Celsius value."
        }
    })

    wgtBtn.addEventListener('click', () => {
        if (kilograms.value !== "") {
            kilograms.style = ""
            pounds.value = kgsToPounds(kilograms.value)
        } else {
            kilograms.style = "border: 1px solid red"
            kilograms.placeholder = "Please enter the Kilograms value."
        }
    })

    dst.addEventListener('click', () => {
        if (kilometers.value !== "") {
            kilometers.style = ""
            miles.value = kmsToMiles(kilometers.value)
        } else {
            kilometers.style = "border: 1px solid red"
            kilometers.placeholder = "Please enter the Kilometers value."
        }
    })

    goHome.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    })
})


function celsiusToFahrenheit(degrees) {
    const temp = (degrees * 9 / 5) + 32
    return temp
}

function kgsToPounds(kgs) {
    const weight = (kgs * 2.2).toFixed(2)
    return weight
}

function kmsToMiles(kms) {
    const distancce = (kms * 0.62137).toFixed(2)
    return distancce
}