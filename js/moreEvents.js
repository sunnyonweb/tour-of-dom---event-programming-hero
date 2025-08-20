// document.getElementById('btn-mouse').addEventListener('mouseenter', function(){ 
//     console.log('event good');
// })


// document.getElementById('btn-mouse').addEventListener('mousemove', function(){ 
//     console.log('event good');
// })


// document.getElementById('btn-mouse').addEventListener('mouseout', function(){ 
//     console.log('event good');
// })


// document.getElementById('user-name').addEventListener('focus',function(){ 
//     console.log('user about to write name');
// })
// document.getElementById('user-mail').addEventListener('focus',function(){ 
//     console.log('user about to write Mail');
// })

// document.getElementById('user-name').addEventListener('blur',function(){ 
//     console.log('user done with name');
// })
// document.getElementById('user-mail').addEventListener('blur',function(){ 
//     console.log('user done with Mail');
// })

// document.getElementById('user-name').addEventListener('keydown',function(event){ 
//     console.log('taping', event.target.value);
// })

document.getElementById('user-name').addEventListener('keyup',function(event){ 
    console.log('taping', event.target.value);
})