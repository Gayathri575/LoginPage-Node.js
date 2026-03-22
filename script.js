const loginBtn = document.getElementById('loginBtn');
const message = document.getElementById('message');
const profileDiv = document.getElementById('profile');
const postsDiv = document.getElementById('posts');

loginBtn.addEventListener('click', async () => {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  message.innerText = 'Logging in...';
  profileDiv.innerHTML = '';
  postsDiv.innerHTML = '';

  try {
    const response = await fetch(`/login?username=${username}&password=${password}`);
    const data = await response.json();

    if(data.success){
      message.style.color = 'green';
      message.innerText = 'Login Successful!';

      profileDiv.innerHTML = `
        <h3>Profile:</h3>
        <p>Name: ${data.profile.name}</p>
        <p>Age: ${data.profile.age}</p>
      `;

      postsDiv.innerHTML = `
        <h3>Posts:</h3>
        <ul>
          ${data.posts.map(post => `<li>${post}</li>`).join('')}
        </ul>
      `;
    } else {
      message.style.color = 'red';
      message.innerText = data.error;
    }
  } catch(err){
    message.style.color = 'red';
    message.innerText = 'Error connecting to server';
  }
});