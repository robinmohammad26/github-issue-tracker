// Login information

document.getElementById('loginBtn').addEventListener('click',() => {
    const users = document.getElementById('user').value;
    const password = document.getElementById('password').value;

    document.getElementById('user').value = '';
    document.getElementById('password').value = '';


    if(users.trim(" ") == '' || password.trim(" ") == ''){
        alert('Invalid Username or Password');
    }
    else if(users == 'admin' && password == 'admin123'){
        alert('Login Successfully')
        window.location.replace('./home.html')
    }
    else{
        alert('Invalid User or Password')
    }
})