function checkresult(){


    let marks = Number(document.getElementById("marks").value);

    let result = document.getElementById("result");

    if (marks >= 90){
        result.innerHTML = "Grade A+";
        // result.style.color = "red";
    }

    else if(marks >= 80){
        result.innerHTML = " Grade A";
    }

    
    else if(marks >= 70){
        result.innerHTML = " Grade b";
    }


    
    else if(marks >= 60){
        result.innerHTML = " Grade c";
    }

     else if(marks >= 50){
        result.innerHTML = " Grade d";
    }

     else{
        result.innerHTML = " Try again";
    }

};

    


    

