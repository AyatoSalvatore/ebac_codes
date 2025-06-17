document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('search-user').addEventListener('click', function() {
        const xhttp = new XMLHttpRequest();
        const user = document.getElementById('user').value;
        const endpoint = `https://api.github.com/users/${user}`;

        xhttp.open('GET', endpoint);
        xhttp.send();

        const avatarElement = document.getElementById('avatar');
        const nameElement = document.getElementById('name');
        const usernameElement = document.getElementById('username');
        const repositoryElement = document.getElementById('repository');
        const followersElement = document.getElementById('followers');
        const followingElement = document.getElementById('following');
        const linkElement = document.getElementById('link');

        fetch(endpoint).then(function(resposta) {
            return resposta.json();
        })
        .then(function(json) {

            if (json.status == 404) {
                throw new Error("user not found");
            }

            avatarElement.src = json.avatar_url;
            nameElement.innerHTML = json.name;
            usernameElement.innerHTML = json.login;
            repositoryElement.innerHTML = json.public_repos;
            followersElement.innerHTML = json.followers;
            followingElement.innerHTML = json.following;
            linkElement.href = json.html_url;
        })
        .catch(function(erro) {
            alert(erro);
        })
    })
})