var lamp = document.getElementById("lamp")
var ligada = false

lamp.onclick = function () {
    if (ligada == false) {
        lamp.src = "./assets/lamp_on.png"
        document.body.style.background = "radial-gradient(circle, white 8%, yellow 100%)"
        lamp.alt = "lampon"
        ligada = true
    } else {
        if (ligada == true) {
            lamp.src = "./assets/lamp_off.png"
            document.body.style.background = "radial-gradient(circle, white 8%, black 100%)"
            lamp.alt = "lampoff"
            ligada = false
        }
    }
}

