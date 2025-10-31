const textInput = document.getElementById("textInput");
const keyInfo = document.getElementById("keyInfo");
const keyDisplay = document.getElementById("keyDisplay");

let allKeys = [];


textInput.addEventListener("keyup",function(event){
    
    keyInfo.innerText="Last Key Pressed :" + event.key;

    allKeys.push(event.key);
    
    keyDisplay.innerText=allKeys.join(" ");
});

