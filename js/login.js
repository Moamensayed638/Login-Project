var user = JSON.parse(localStorage.getItem('user')) || [];

var signInEmail = document.getElementById('signEmail');
var signInPassword = document.getElementById('signPassword');
var message = document.getElementById('message');

document.getElementById('login').addEventListener('click', function () {
    if (signInEmail.value.trim() === '' || signInPassword.value.trim() === '') {
        message.innerHTML = `<p class='text-danger text-center'> All inputs are required</p>`;
        return;
    }

    checkUser();
});

function checkUser() {
    let found = false;

    for (let i = 0; i < user.length; i++) {
        if (
            signInEmail.value.trim().toLowerCase() === user[i].email.toLowerCase() &&
            signInPassword.value === user[i].password
        ) {
            found = true;
            localStorage.setItem('userName', user[i].name);
            location.href = 'home.html';
            break;
        }
    }

    if (!found) {
        message.innerHTML = `<p class='text-danger text-center'> Invalid email or password</p>`;
    }
}
