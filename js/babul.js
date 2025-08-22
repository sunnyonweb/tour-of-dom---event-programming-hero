//list-item-2   click handeler
document.getElementById('item-2').              addEventListener('click', function(event){ 
    console.log('click');
    // event.stopPropagation()
    event.stopImmediatePropagation()
})

// ol-list click handaler
document.getElementById('list-item').           addEventListener('click', function(){ 
    console.log('ol click');
})


// section click handaler
document.getElementById('section').           addEventListener('click', function(){ 
    console.log('section click');
})
