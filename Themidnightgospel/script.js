fetch("paginaprincipal/texto0.txt")
.then(res => {
    console.log("RESPUESTA:", res);
    return res.text();
})
.then(data => {
    console.log("TEXTO:", data);
    document.getElementById("textoPrincipal").innerText = data;
})
.catch(error => {
    console.log("ERROR REAL:", error);
});