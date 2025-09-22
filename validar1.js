function ejercicio1(event) {
    if (event) event.preventDefault();
    let capital = Number(document.getElementById("capital").value);
    let ganancia = capital * 0.02;
    let total = capital + ganancia;
    document.getElementById("resultado1").innerText = "Su inversión fue de $" + capital + ", obtendrá una ganancia mensual de $" + ganancia + " para un total de $" + total;
    return false; 
};
function ejercicio2() {
    let sueldo = Number(document.getElementById("sueldo").value);
    let venta1 = Number(document.getElementById("venta1").value);
    let venta2 = Number(document.getElementById("venta2").value);
    let venta3 = Number(document.getElementById("venta3").value);
    let comision = (venta1 + venta2 + venta3) * 0.10;
    let total = sueldo + comision;
    document.getElementById("resultado2").innerHTML = "Obtuvo una comisión de $" + comision + ". Su salario total será de $" + total;
}


function ejercicio3() {
    let compra = Number(document.getElementById("compra").value);
    let descuento = compra * 0.15;
    let pagoFinal = compra - descuento;
    document.getElementById("resultado3").innerHTML = "Descuento de $" + descuento + ". El monto final a pagar es $" + pagoFinal;
}


function ejercicio4() {
    let porcentaje1 = Number(document.getElementById("porcentaje1").value);
    let porcentaje2 = Number(document.getElementById("porcentaje2").value);
    let porcentaje3 = Number(document.getElementById("porcentaje3").value);
    let examen = Number(document.getElementById("examen").value);
    let trabajo = Number(document.getElementById("trabajo").value);

    let promedio = (porcentaje1 + porcentaje2 + porcentaje3) / 3;
    let final = (promedio * 0.55) + (examen * 0.30) + (trabajo * 0.15);

    document.getElementById("res4").innerHTML = "Su calificación final es " + final.toFixed(2) ;
}


function ejercicio5() {
    let nacimiento = Number(document.getElementById("nacimiento").value);
    let actual = Number(document.getElementById("actual").value);
    let edad = actual - nacimiento;
    document.getElementById("res5").innerHTML = "Usted tiene " + edad + " años de edad";
}


function ejercicio6() {
    let entrada = document.getElementById("palabras").value.split(",");
    let numeros = ["cero","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve"];
    let salida = entrada.map(p => {
        let i = numeros.indexOf(p.trim().toLowerCase());
        return i === -1 ? -1 : i;
    });
    document.getElementById("res6").innerHTML = "Los valores numéricos son: [" + salida.join(", ") + "]";
}


function ejercicio7() {
    let horas = Number(document.getElementById("horas").value);
    let pago = Number(document.getElementById("pagoHora").value);
    let total;
    
    if (horas <= 40) {
        total = horas * pago;
    } else {
        let extras = horas - 40;
        if (extras <= 8) {
            total = (40*pago) + (extras*pago*2);
        } else {
            total = (40*pago) + (8*pago*2) + ((extras-8)*pago*3);
        }
    }
    document.getElementById("res7").innerHTML = "Su pago total por " + horas + " horas es: $" + total;
}

function ejercicio8() {
    let salario = Number(document.getElementById("salario").value);
    let antig = Number(document.getElementById("antig").value);
    let porc = 0;
    if (antig < 1) porc = 0.05;
    else if (antig < 2) porc = 0.07;
    else if (antig < 5) porc = 0.10;
    else if (antig < 10) porc = 0.15;
    else porc = 0.20;
    let utilidad = salario * porc;
    document.getElementById("res8").innerHTML = "Basado en su antigüedad de " + antig + " años, usted tendrá una utilidad anual de $" + utilidad;
}

    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const comentarios = document.getElementById("comentarios");
    const acepto = document.getElementById("acepto");
    const form = document.getElementById("registro");
    const res9 = document.getElementById("res9");

    const errNombre = document.getElementById("err-nombre");
    const errEmail = document.getElementById("err-email");
    const errPassword = document.getElementById("err-password");
    const errComentarios = document.getElementById("err-comentarios");
    const errAcepto = document.getElementById("err-acepto");

    const emailPat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordPat = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/; 

    function validarNombre() {
    const val = nombre.value.trim();
    if (val === "") {
        errNombre.innerText = "El nombre es obligatorio.";
        return false;
    }
    errNombre.innerText = "";
    return true;
    }

    function validarEmail() {
    const val = email.value.trim();
    if (val === "") {
        errEmail.innerText = "El email es obligatorio.";
        return false;
    }
    if (!emailPat.test(val)) {
        errEmail.innerText = "El email no tiene formato válido.";
        return false;
    }
    errEmail.innerText = "";
    return true;
    }

    function validarPassword() {
    const val = password.value;
    if (val.length < 6) {
        errPassword.innerText = "La contraseña debe tener al menos 6 caracteres.";
        return false;
    }
    if (!passwordPat.test(val)) {
        errPassword.innerText = "La contraseña debe contener minúscula, mayúscula y un dígito.";
        return false;
    }
    errPassword.innerText = "";
    return true;
    }

    function validarComentarios() {
    const val = comentarios.value.trim();
    if (val === "") {
        errComentarios.innerText = "Los comentarios son obligatorios.";
        return false;
    }
    if (val.length > 50) {
        errComentarios.innerText = "Los comentarios no deben exceder 50 caracteres.";
        return false;
    }
    errComentarios.innerText = "";
    return true;
    }

    function validarAcepto() {
    if (!acepto.checked) {
        errAcepto.innerText = "Debes aceptar las condiciones del servicio.";
        return false;
    }
    errAcepto.innerText = "";
    return true;
    }

    nombre.addEventListener("blur", validarNombre);
    email.addEventListener("blur", validarEmail);
    password.addEventListener("blur", validarPassword);
    comentarios.addEventListener("blur", validarComentarios);
    acepto.addEventListener("change", validarAcepto);

    form.addEventListener("submit", function(e) {
    e.preventDefault(); 

    const vNombre = validarNombre();
    const vEmail = validarEmail();
    const vPassword = validarPassword();
    const vComentarios = validarComentarios();
    const vAcepto = validarAcepto();

    if (vNombre && vEmail && vPassword && vComentarios && vAcepto) {
        res9.innerText = "Formulario válido. (Simulación: envío exitoso)";
    } else {
        res9.innerText = "Formulario inválido. Revisa los errores mostrados.";
    }
    });

    function removeScriptTags(html) {
      if (!html) return html;
        return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
      }

      document.getElementById("btnSanitizar").addEventListener("click", function() {
          const entrada = document.getElementById("htmlInput").value;
          const limpio = removeScriptTags(entrada);
      document.getElementById("res10").innerText = limpio;
    });