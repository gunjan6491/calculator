let expression = "";

let number = document.querySelectorAll(".number-btn");
let operator = document.querySelectorAll(".operation-btn");
let action = document.querySelectorAll(".action-btn");
let equal = document.querySelector(".equals-btn");
let decimal = document.querySelector(".decimal-btn");
let value = document.querySelector(".display-value");
let percent = document.querySelector(".percent-btn");

// update display

function updateDisplay() {
  if (expression === "") {
    value.innerText = "0";
  } else {
    value.innerText = expression.replace(/\*/g, "x").replace(/\//g, "÷");
  }
}

//number
function number_value(number) {
  number.forEach((num) => {
    num.addEventListener("click", function () {
      expression += num.dataset.value;
      updateDisplay();
    });
  });
}

// operator

function operator_value(operator){
    operator.forEach((op)=>{
        op.addEventListener("click",function(){

            if (expression==="") return ;

            let last=expression[expression.length-1]

            if (["+","-","*","/"].includes(last)){
                expression=expression.slice(0,-1)+op.dataset.operation

            }else{
                expression+=op.dataset.operation
            }
            updateDisplay()

        })
    })
}

function equals(equal){
    equal.addEventListener("click",
        function(){
            try{
                let result=eval(expression);
                expression=result.toString();
                updateDisplay()
            }
            catch{
                if (expression===""){
                    value.innerText="Error"
                }
            }
        }
    )
}

function actions(action){
 
  action.forEach((act)=>{
    act.addEventListener("click",function(){

        if (act.dataset.action==="clear"){
            expression=""
            updateDisplay()
        }
        else if (act.dataset.action==="delete"){
            expression=expression.slice(0,-1)
            updateDisplay()
        }
    })
  })

}

function decimal_handle(decimal){
    decimal.addEventListener("click",function(){

        if (!expression.includes(".")){
        expression+=decimal.dataset.value
        updateDisplay()
        }
    })
}

function percent_handle(percent){
    percent.addEventListener("click",function(){
        
        let lastnumber= expression.split(/[+\-*/]/).pop()

        let percentvalue=Number(lastnumber)/100
        expression=expression.slice(0,-lastnumber.length)+percentvalue
        value.innerText += "%";
    })
}

number_value(number);
operator_value(operator)
equals(equal)
actions(action)
decimal_handle(decimal)
percent_handle(percent)
