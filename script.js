var firstNum = "";
var secondNum = "";
var myOperator = "";

function pressNumber(n) {
   
     if (myOperator == "") {
          firstNum = firstNum + n;
        document.getElementById("screen").value = firstNum;
    } 
   
    else {
        secondNum = secondNum + n;
       
       
        document.getElementById("screen").value = secondNum;
    }
}

function setOperator(op) {
    if (firstNum != "") {
        myOperator = op;
      
        document.getElementById("screen").value = ""; 
    }
}


function resetAll() {
    
    firstNum = "";
     secondNum = "";
       
    myOperator = "";
    document.getElementById("screen").value = "";
}

function showResult() {
    
    var answer = 0;
     
    
    var n1 = parseFloat(firstNum);
    
     var n2 = parseFloat(secondNum);

    if (myOperator == "+") {
         answer = n1 + n2;
    } else if (myOperator == "-") {
        answer = n1 - n2;
    } else if (myOperator == "*") {
        answer = n1 * n2;
    } else if (myOperator == "/") {
      
        if (n2 == 0) {
         
              answer = "Error!";
        } else {
            answer = n1 / n2;
        }
    }

            document.getElementById("screen").value = answer;
            firstNum = answer.toString();
         secondNum = "";
    myOperator = "";
}