function Init() {
    let n1 = Number(document.getElementById ("num1").value);
    let n2 = Number(document.getElementById ("num2").value);
    
    let result = Maxim(n1, n2);
    
    document.getElementById("resultat").innerHTML = result;
    
}

function Maxim(x,y) {
   if ( x > y){
    return x;
   }
   else {
    return y;
    }
}