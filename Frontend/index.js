
const button1 = document.getElementById("button");
const buttonEnv = document.getElementById("buttonPost");
const buttonAct = document.getElementById("buttonPatch");

const divGet = document.querySelector("#Resultados_get");
const divPost = document.querySelector("#Resultados_post");
const divPatch = document.querySelector("#Resultados_patch");

const divNuevo = document.createElement("div");



const get = async () => {


    //No Axios Por Falta de build
    try {
        const response = await fetch("http://localhost:5000/task");

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const res = await response.json();

        const html = res.map((data) => {
            return `<div>
         <input type="checkbox"> ${data.id}. ${data.title} de  ${data.nombres} con email: ${data.emails}

          </div>`}).join("");

        divNuevo.innerHTML = html;
        divGet.appendChild(divNuevo);

    } catch (e) {
        console.log(e);
        divGet.innerHTML = "hubo un error: " + (e instanceof Error ? e.message : e);
    }
}

const post = async () => {
    const texto = document.getElementById("text");
    const divNuevo = document.createElement("div");


    //No Axios Por Falta de build
    try {
        const response = await fetch("http://localhost:5000/task", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: texto.value,
                completed: false
            })
        });

        texto.value = "";

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const res = await response.json();


        const html = res.map((data) => {
            return `<div>
          ${data.title} - ${data.completed}

          </div>`}).join("");

        //Se agrega al HTML
        divNuevo.innerHTML = html;
        divPost.appendChild(divNuevo);

    } catch (e) {
        console.log(e);
        divPost.innerHTML = "hubo un error: " + (e instanceof Error ? e.message : e);
    }
}

const patch = async () => {

    debugger;

    const divNuevo = document.createElement("div"); 
    const texto = document.getElementById("textPatch").value;
    const id = document.getElementById("numerosPatch").value;


    try {
        const response = await fetch(`http://localhost:5000/task/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: texto,
                completed: false
            })
        });

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const res = await response.json();
        console.log(res);

        const html = res.map((r) => (`<p>Tarea actualizada con ${r.id} a: ${r.title}</p>`)).join("");
        divNuevo.innerHTML = html;
        divPatch.appendChild(divNuevo);

    } catch (e) {
        console.log(e);
        divPatch.innerHTML = `Error: ${e instanceof Error ? e.message : e}`;
    }
}


button1.addEventListener('click', get);
buttonEnv.addEventListener('click', post);
buttonAct.addEventListener('click', patch);
