document.getElementById("submit").addEventListener("click",() => {
    const wbcValue = document.getElementById("wbc").value;
    const bacteriaValue = document.getElementById("bacteria").value;
    const nitriteValue = document.getElementById("nitrite").value;
    const lEsteraseValue = document.getElementById("l-esterase").value;
    const proteinValue = document.getElementById("protein").value;
    let result;

    
    
    if(wbcValue > 10 && (bacteriaValue === "Present" || nitriteValue === "Positive" || lEsteraseValue === "Positive" || proteinValue === "Positive" )){
        result = "Infection"

        
    }
    else{
        result = "No infection";
    }
    document.getElementById("result").innerHTML = result ;
    

    
});