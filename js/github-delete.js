document.getElementById('input-delete').addEventListener('keyup', function(event){
    const text = event.target.value;
    btnDelete = document.getElementById('btn-delete');
    if(text === 'Delete'){
        console.log('Delete Type');
        btnDelete.removeAttribute('disabled')
    }
    else{
         console.log('somthing else')
        btnDelete.setAttribute('disabled', true)
    }

})