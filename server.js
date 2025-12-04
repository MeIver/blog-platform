const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const passport = require('passport');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(express.static('public'));

// 模拟博客文章数据
let posts = [
  { id: 1, title: '第一篇博客', content: '这是我的第一篇博客文章' },
  { id: 2, title: '学习Node.js', content: '今天学习了Node.js的基础知识' }
];

app.get('/', (req, res) => {
  res.render('index', { posts: posts });
});

app.get('/api/posts', (req, res) => {
  res.json(posts);
});

app.post('/api/posts', (req, res) => {
  const newPost = {
    id: posts.length + 1,
    title: req.body.title,
    content: req.body.content
  };
  posts.push(newPost);
  res.json(newPost);
});

app.listen(PORT, () => {
  console.log(`博客平台运行在 http://localhost:${PORT}`);
});