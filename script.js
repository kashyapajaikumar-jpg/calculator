let display = document.getElementById("display");

let buttons = document.querySelectorAll("button");

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        if(button.innerText == "="){

            let expression = display.value;

            let operator = "";

            if(expression.includes("+")){
                operator = "+";
            }
            else if(expression.includes("-")){
                operator = "-";
            }
            else if(expression.includes("*")){
                operator = "*";
            }
            else if(expression.includes("/")){
                operator = "/";
            }

            if(operator != ""){

                let numbers = expression.split(operator);

                let firstNumber = parseFloat(numbers[0]);

                let secondNumber = parseFloat(numbers[1]);

                if(operator == "+"){
                    display.value = firstNumber + secondNumber;
                }

                else if(operator == "-"){
                    display.value = firstNumber - secondNumber;
                }

                else if(operator == "*"){
                    display.value = firstNumber * secondNumber;
                }

                else if(operator == "/"){

                    if(secondNumber == 0){
                        display.value = "Error";
                    }

                    else{
                        display.value = firstNumber / secondNumber;
                    }

                }

            }

        }

        else if(button.innerText == "Clr"){

            display.value = "";

        }

        else{

            display.value += button.innerText;

        }

    });

});