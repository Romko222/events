const red = document.getElementById('red')
const white = document.getElementById('white')
const green = document.getElementById('green')

red.addEventListener("input", (event) => {
    document.body.style.backgroundColor = "red"
})

white.addEventListener("input", (event) => {
    document.body.style.backgroundColor = "white"
})

green.addEventListener("input", (event) => {
    document.body.style.backgroundColor = "green"
})

// task 2

const nameInput = document.getElementById('name-input')
const nameOutput = document.getElementById('name-output')

nameInput.addEventListener("input", (e) => {
    let name = e.target.value
    let trimmed = name.trim()
    if(trimmed !== "") {
        nameOutput.textContent = trimmed
    } else {
        nameOutput.textContent = "незнайомець"
    } 
})

// task 3

const validationInput = document.getElementById('validation-input')

validationInput.addEventListener("blur", (e) => {
    if(e.target.value.length < 6) {
        validationInput.classList.remove("valid")
        validationInput.classList.add("invalid")
    } else {
        validationInput.classList.remove("invalid")
        validationInput.classList.add("valid")
    }
})

// task 4

const text = document.getElementById('text')
const fontSizeControl = document.getElementById('font-size-control')

fontSizeControl.addEventListener("input", (e) => {
    console.log(e.target.value)
    text.style.fontSize = `${e.target.value}px`
})