const screen = document.getElementById("screen");
const button = document.querySelectorAll("button");

let currentInput = "";

button.forEach(function (button){
    button.addEventListener("click" , function(){
        const value = button.dataset.value;

        if(value === "="){
            try{
                const result = eval(currentInput);
                screen.textContent = result;
                currentInput = result.toString();
            } catch(error){
                screen.textContent = "Error";
                currentInput = "";
            }
        }else{
            currentInput = currentInput + value;
            screen.textContent = currentInput;
        }
    })
})