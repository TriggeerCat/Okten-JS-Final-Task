const userID = new URLSearchParams(window.location.search).get('user');
const userInfoBlock = document.getElementById('user-info-block');
const postsInfoBlock = document.getElementById('posts-info-block');
const buttonPosts = document.getElementById('button-posts');

const fetchUser = async () => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userID}`);
    return await response.json();
}

const fetchPosts = async () => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userID}/posts`);
    return await response.json();
}

const displayUserInfo = (user) => {
    for (const userKey in user) {
        const userKeyBlock = document.createElement('div');
        userKeyBlock.classList.add('user-one-info');

        switch (userKey) {
            case 'address':
            case 'company':
                userKeyBlock.innerHTML += `<p>${userKey}: `;
                for (const key in user[userKey]) {
                    if (key === 'geo') userKeyBlock.innerHTML += `<p>lat: ${user[userKey][key].lat}; lng: ${user[userKey][key].lng}</p>`
                    else userKeyBlock.innerHTML += `<p>${key}: ${user[userKey][key]}</p>`;
                }
                userKeyBlock.innerHTML += `</p>`;
                userInfoBlock.append(userKeyBlock);
                break;
            default:
                userKeyBlock.innerHTML = `<p>${userKey}: ${user[userKey]}</p>`;
                userInfoBlock.append(userKeyBlock);
        }
    }
}

const displayPostTitles = (posts) => {
    for (const post of posts) {
        const postTitleBlock = document.createElement('div');
        const buttonPostsDetails = document.createElement('button');

        postTitleBlock.innerHTML = `<p>${post.title}</p>`;
        buttonPostsDetails.innerHTML = 'See details';
        buttonPostsDetails.addEventListener('click', () => {
            window.location.href = `post-details.html?post=${post.id}`;
        })

        postTitleBlock.append(buttonPostsDetails);
        postTitleBlock.classList.add('post-title-block');
        postsInfoBlock.append(postTitleBlock);
    }
}

const fillUserPage = async () => {
    const user = await fetchUser();
    const posts = await fetchPosts();
    userInfoBlock.classList.add('outlined-block');

    displayUserInfo(user);
    userInfoBlock.append(buttonPosts);
    userInfoBlock.append(postsInfoBlock);

    buttonPosts.addEventListener('click', () => {
        displayPostTitles(posts);
        buttonPosts.disabled = true;
    })
}

fillUserPage().then();