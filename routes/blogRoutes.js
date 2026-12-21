import express from 'express';
import Blog from '../models/Blog.js';
import { valadatetocken } from '../utiles/validateter.js';

const router = express.Router();

router.get('/home', valadatetocken, async (req, res) => {
  try {
    const blogs = await Blog.find({}).populate('author');

    res.render('home.ejs', {
      isLoggedIn: true,
      name: req.user.name,
      username: req.user.username,
      blogs,
    });
  } catch (err) {
    res.send(err);
  }
});

router.get('/createBlog', valadatetocken, (req, res) => {
  try {
    res.render('createBlog.ejs', {
      isLoggedIn: true,
      name: req.user.name,
      username: req.user.username,
    });
  } catch (err) {
    res.send(err);
  }
});
router.post('/createBlog', valadatetocken, async (req, res) => {
  try {
        const blog = await Blog.create({
            title: req.body.title,
            content: req.body.content,
            author: req.user._id
        });
       
       res.redirect('/myBlogs');

  } catch (err) {
    res.send(err);
  }
});
  router.get('/myBlogs', valadatetocken, async (req, res) => {
    try {
      const blogs = await Blog.find({ author: req.user._id }).populate('author');

      res.render('home.ejs', {
        isLoggedIn: true,
        name: req.user.name,
        username: req.user.username,
        blogs,
      });
    } catch (err) {
      res.send(err);
    }
  });
export default router;


