function calcular() { 
    let categoría=""

    if (seleccionar=1) {
        categoría="Económico (S/.50)"
    }
    else if (seleccionar=2) {
        categoría="Semi-Cama (S/.70)"
    }
    else if (seleccionar=3) {
        categoría="Cama (S/.90)"
    }
    else if (seleccionar=4) {
        categoría="VIP (S/.120)"
    }
    else {
        categoría="Error"
    }
document.getElementById("categoría").innerHTML=
"Seleccionar:" + seleccionar +"<br>"
"categoría" + categoría;
}