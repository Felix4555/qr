const nombreInput = document.getElementById("nombre");
const textoInput = document.getElementById("texto");
const colorInput = document.querySelectorAll(".color-option input");
const btnGenerar = document.getElementById("btn-generar");
const canvas = document.getElementById("qrcode");
const btnDescargar = document.getElementById("btn-descargar");

function ValidarCampos() {
    const nombreValidos = nombreInput.value.trim() !== "";
    const textoValido = textoInput.value.trim() !== "";
    btnGenerar.disabled = !(nombreValidos && textoValido);
}

nombreInput.addEventListener("input", ValidarCampos);
textoInput.addEventListener("input", ValidarCampos);

function GenerarQR() {
    const texto = textoInput.value.trim();
    const color = document.querySelector("input[name='color']:checked").value;
    if (!texto) return
    QRCode.toCanvas(canvas, texto, {
        color: {
            dark: color,
            light: "#fff"
        },
        with: 200,
        margin: 2


    }, function (error) {
        if (error) console.error(error)
        else {
            btnDescargar.disabled = false
        }
    })

}

function descargarQR() {
    const enlace = document.createElement("a")
    const nombreQR = nombreInput.value.trim() || "codigoQR"
    const enlaceQR = canvas.toDataURL("image/png")
    enlace.href = enlaceQR
    enlace.download = `${nombreQR}.png`
    enlace.click()
}


function reiniciarFormulario() {
    nombreInput.value = ""
    textoInput.value = ""
    colorInput.forEach(input => input.checked = false)
    btnGenerar.disabled = true
    btnDescargar.disabled = true
    canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height)
    ValidarCampos()
}


