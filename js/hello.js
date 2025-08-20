document.getElementById('btn-update').addEventListener('click', function () {
    // console.log('btn clicked');
    const titileElement = document.getElementById('title-text');
    console.log(titileElement);
    titileElement.innerText = 'Hi I am Updated'
    titileElement.style.color = "red";
    document.body.style.backgroundColor = 'pink';
})


document.getElementById('btn-name').addEventListener('click',function(){

    const nameInput = document.getElementById('input-text')

    const name = nameInput.value;
    console.log(name); 

    const nameP = document.getElementById('name');
    nameP.innerText = name;
    nameP.style.color = 'green';
})