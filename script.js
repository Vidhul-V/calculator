// display num in input box

function displaynumber(num){
display.value+=num
}

function clearbox(){
    display.value=""
}

function evaluateexp(){
    display.value=eval(display.value)
}

function removelastitem(){
    display.value=display.value.slice(0,-1)
}