function setExpression(e){
   inp.value+=e.target.value
}

function getResult(){
  inp.value=eval(inp.value)  
}

function allClear(){
    inp.value=""
}

function backSpace() {
    inp.value=inp.value.slice(0,(inp.value.length-1))
    
}