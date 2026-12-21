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
    res.send(err.message);
  }
});

router.get('/createBlog', valadatetocken, (req, res) => {
  try {
    res.render('createBlog.ejs', {
      content: '',
      title: '',
      isLoggedIn: true,
      name: req.user.name,
      username: req.user.username,
    });
  } catch (err) {
    res.send(err.message);
  }
});
router.post('/createBlog', valadatetocken, async (req, res) => {
  try {
    const blog = await Blog.create({
      title: req.body.title,
      content: req.body.content,
      author: req.user._id,
    });

    res.redirect('/myBlogs');
  } catch (err) {
    res.send(err.message);
  }
});
router.get('/myBlogs', valadatetocken, async (req, res) => {
  try {
    const blogs = await Blog.find({ author: req.user._id }).populate('author');

    res.render('mybloges.ejs', {
      isLoggedIn: true,
      name: req.user.name,
      username: req.user.username,
      blogs,
    });
  } catch (err) {
    res.send(err.message);
  }
});
router.get('/editBlog', valadatetocken, async (req, res) => {
  try {
    const id = req.query.blogId;
    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).send('Blog not found');
    }

    res.render('createBlog.ejs', {
      id: blog._id,
      content: blog.content,
      title: blog.title,
      isLoggedIn: true,
      name: req.user.name,
      username: req.user.username,
    });
  } catch (err) {
    res.send(err.message);
  }
});

router.post('/updateBlog', valadatetocken, async (req, res) => {
  try {
    const { blogId, title, content } = req.body;
    const userId=  req.user._id;
    const blog = await Blog.findById(blogId);
    if(!blog){
      throw new Error('Blog not found');
    }
    const authorId = blog.author;
    if (!userId.equals(authorId)) {
      throw new Error('not authorize');
    }
    const updatedBlog = await Blog.findByIdAndUpdate(
      blogId,
      {
        title: title,
        content: content,
      },
      { new: true, runValidators: true }
    );

    if (!updatedBlog) {
           throw new Error('Blog not found');
    }
    res.redirect('/myBlogs');
  } catch (err) {
    res.send(err.message);
  }
});
router.post('/deleteBlog', valadatetocken, async (req, res) => {
  try {
        const { blogId} = req.body;
        const userId = req.user._id;
        const blog = await Blog.findById(blogId);
        if (!blog) {
          throw new Error('Blog not found');
        }
        

        const authorId = blog.author;
        if (!userId.equals(authorId)) {
          console.log(authorId);
          console.log(userId);
          throw new Error('not authorize');
        }
        const deletedBlog = await Blog.findByIdAndDelete(blogId);
          if (!deletedBlog) {
            throw new Error('Blog not found');
          }
       
        res.redirect('/myBlogs');
  } catch (err) {
    res.send(err.message);
  }
});
export default router;
