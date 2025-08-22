function addName(){
    // console.log('clicked');
    const nameInput = document.getElementById('user-name');
    const newName = nameInput.value;

    // parrent
    const nameContainer = document.getElementById('name-container');

    // create p
    const p = document.createElement('p');
    p.innerText = newName;

    // append
    nameContainer.appendChild(p);
    nameInput.value = '';

}