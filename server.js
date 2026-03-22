const express = require('express');
const EventEmitter = require('events');
const app = express();
const port = 3000;

const emitter = new EventEmitter();

// Serve static files
app.use(express.static('.'));

// Dummy login check
function loginUser(username, password){
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if(username === 'admin' && password === '1234'){
        const user = { userId: 101, username };
        emitter.emit('login', user);
        resolve(user);
      } else {
        reject('Invalid credentials');
      }
    }, 1000);
  });
}

// Dummy async fetch profile
function fetchProfile(userId){
  return new Promise((resolve) => {
    setTimeout(() => {
      const profile = { userId, name: 'Gayathri', age: 20 };
      emitter.emit('profileFetched', profile);
      resolve(profile);
    }, 1000);
  });
}

// Dummy async fetch posts
function fetchPosts(userId){
  return new Promise((resolve) => {
    setTimeout(() => {
      const posts = ['Post 1', 'Post 2', 'Post 3'];
      emitter.emit('postsFetched', posts);
      resolve(posts);
    }, 1000);
  });
}

// API endpoint
app.get('/login', async (req, res) => {
  const { username, password } = req.query;
  try {
    const user = await loginUser(username, password);
    const profile = await fetchProfile(user.userId);
    const posts = await fetchPosts(user.userId);
    res.json({ success: true, profile, posts });
  } catch(err) {
    res.json({ success: false, error: err });
  }
});

// EventEmitter logs
emitter.on('login', (user) => console.log('Event: Login -', user.username));
emitter.on('profileFetched', (profile) => console.log('Event: Profile fetched -', profile.name));
emitter.on('postsFetched', (posts) => console.log('Event: Posts fetched -', posts.length));

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));