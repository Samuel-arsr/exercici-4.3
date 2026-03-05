function nota(){
    let nota = document.getElementById("nota").value;

    if (nota<5) {
        document.getElementById("output").innerHTML = "SUSPÈS";
    } else if(nota<=6) {
        document.getElementById("output").innerHTML = "SUFICIENT";
    } else if(nota<=7) {
        document.getElementById("output").innerHTML = "BÉ";
    } else if(nota<9) {
        document.getElementById("output").innerHTML = "NOTABLE"
    } else if(nota<=10) {
        document.getElementById("output").innerHTML = "EXCEL·LENT"
    }

}