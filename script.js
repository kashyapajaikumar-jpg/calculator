let display = document.getElementById("display");

let buttons = document.querySelectorAll("button");

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        if(button.innerText == "="){

            display.value = eval(display.value);

        }

        else if(button.innerText == "Clr"){

            display.value = "";

        }

        else{

            display.value += button.innerText;

        }

    });

});