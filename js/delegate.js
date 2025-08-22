// const items = document.getElementsByClassName('item');
// for(const item of items){
//     item.addEventListener('click', function(event){
        // console.log(event.target.parentNode);
//         console.log(event.target.parentNode.removeChild(event.target));
//     })
// }

document.getElementById('item-list').addEventListener('click', function(event){
    console.log(event.target);
    event.target.parentNode.removeChild(event.target);
})


// add a new item
document.getElementById('btn-add-item').addEventListener('click',function(){ 
    // console.log('click');
    const ol = document.getElementById('item-list');
        // new item
        const li = document.createElement('li');
        li.classList.add('item')
        li.innerText = ' Brand new item';

        // add the item
        ol.appendChild(li);
})