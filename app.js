//Array para los valores que se van a agregar
let amigos = [];


function agregarAmigo(){
let amigosUsuario = document.getElementById("amigo").value;

if (amigosUsuario == ""){
    alert('Ingrese un valor valido');
    return;
}
 amigos.push(amigosUsuario);

 mostrarLista();


document.getElementById("amigo").value = "";
}
function mostrarLista() {
    let lista = document.getElementById("listaAmigos");

    // Limpiamos el contenido anterior
    lista.innerHTML = "";

    // Recorremos el array y creamos <li> para cada amigo
    amigos.forEach(function(nombre) {
        let li = document.createElement("li");
        li.textContent = nombre;
        lista.appendChild(li);
    });

}

function sortearAmigo(){
    if (amigos === 0){
        alert('Ingrese a sus amigos');
        return;
    }
    let indice = Math.floor(Math.random() * amigos.length);
    let ganador = amigos[indice]

    document.getElementById("listaAmigos").innerHTML = "";
    document.getElementById("listaAmigos").innerHTML = ganador;
    document.getElementById('Sortear amigo secreto').setAttribute('disabled', 'true');

    amigos = [];

    

}

 

