const usersList = document.getElementById('users-list');

const fetchData = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    return await response.json();
}

const displayUsers = (users) => {
    for (const user of users) {
        const userBlock = document.createElement('div');
        const idNameBlock = document.createElement('div');
        const buttonDetails = document.createElement('button');

        userBlock.classList.add('outlined-block', 'user-block');
        idNameBlock.innerText = `${user.id}. ${user.name}`;
        buttonDetails.innerText = 'See details';
        buttonDetails.addEventListener('click', () => {
            window.location.href = `src/pages/user-details.html?user=${user.id}`;
        })

        usersList.append(userBlock);
        userBlock.append(idNameBlock, buttonDetails);
    }
}

const fillList = async () => {
    const users = await fetchData();
    displayUsers(users);
}

fillList().then();