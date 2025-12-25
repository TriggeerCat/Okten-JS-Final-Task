const postID = new URLSearchParams(window.location.search).get('post');
const postInfoBlock = document.getElementById('post-info-block');
const commentsBlock = document.createElement('div');

const fetchPost = async () => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postID}`);
    return await response.json();
}

const fetchComments = async () => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postID}/comments`);
    return await response.json();
}

const displayPostInfo = (post) => {
    for (const postKey in post) {
        const postKeyBlock = document.createElement('div');
        postKeyBlock.classList.add('post-one-info')

        postKeyBlock.innerHTML = `<p>${postKey}: ${post[postKey]}</p>`;
        postInfoBlock.append(postKeyBlock);
    }
};

const displayComments = (comments) => {
    for (const comment of comments) {
    const commentBlock = document.createElement('div');
    commentBlock.innerHTML = `
            <div>${comment.email}: ${comment.name}</div>
            <div>${comment.body}</div>
        `;
    commentBlock.classList.add('comment-block');
    commentsBlock.append(commentBlock);
}};

const fillPostPage = async () => {
    const post = await fetchPost();
    const comments = await fetchComments();

    postInfoBlock.classList.add('outlined-block');
    commentsBlock.id = 'comments-block';

    displayPostInfo(post);
    displayComments(comments);

    postInfoBlock.append(commentsBlock);
}

fillPostPage().then();