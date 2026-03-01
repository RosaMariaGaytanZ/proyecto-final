let mensaje =  document.getElementById('mensaje');
let btnMensaje = document.getElementById('btnMensaje');
let itemList = document.getElementById ('itemList');

function addItemButtonClick () {
    let itemText = mensaje.value;
    const ahora = new Date ();
    let newItem = document.createElement ('li');
    //crear un elemento span
    let textSpan = document.createElement ('span');
    textSpan.textContent = itemText;
    newItem.appendChild(textSpan)

    const fechaTexto = ` [${ahora.getDate()}/${ahora.getMonth() + 1}/${ahora.getFullYear()} ${ahora.getHours()}:${ahora.getMinutes()}] `;

    let dateSpan = document.createElement('span');
    dateSpan.textContent = fechaTexto;
    newItem.appendChild(dateSpan);

    let deleteButton = document.createElement ('button');
    deleteButton.textContent = 'Eliminar'

    deleteButton.addEventListener('click', function(){
        newItem.remove();
    })

    newItem.appendChild(deleteButton)
    itemList.appendChild(newItem)
    comentarioInput.value = ''
}


btnMensaje.addEventListener('click', addItemButtonClick)

