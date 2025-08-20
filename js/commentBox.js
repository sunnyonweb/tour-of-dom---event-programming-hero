document.getElementById('post-comment').addEventListener('click', function(){
    // console.log('clicked');
    const commentTextBox = document.getElementById('comment-text-box');
    const newComment = commentTextBox.value;
    // console.log(newComment); 
    const commentContainer = document.getElementById('comment-container')
    console.log(commentContainer);
    // create a coment p and set the innertext
    const commentElement = document.createElement('p');
    commentElement.classList.add('comment')
    commentElement.innerText = newComment;
    // append the new p tag to the parrent node
    commentContainer.appendChild(commentElement);
    // clean the text area
    commentTextBox.value = '';

})