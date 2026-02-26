import Post from '../models/Post.js';

// @desc    Get all posts with pagination and search
// @route   GET /api/posts
// @access  Public
export const getPosts = async (req, res, next) => {
  try {
    const { search, page = 1, limit = 5 } = req.query;
    const query = {};

    // Search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Post.countDocuments(query);

    const posts = await Post.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    res.json({
      posts,
      currentPage: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
      totalPosts: total
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new post
// @route   POST /api/posts
// @access  Public (Private with auth)
export const createPost = async (req, res, next) => {
  try {
    const { title, content, username, tags } = req.body;

    // Validation
    if (!title || !content || !username) {
      return res.status(400).json({
        message: 'Please provide title, content, and username'
      });
    }

    const post = await Post.create({
      title,
      content,
      username,
      tags: tags || [],
      userId: req.user?._id // Will be populated when auth is enabled
    });

    res.status(201).json(post);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a post
// @route   DELETE /api/posts/:id
// @access  Public (Private with auth)
export const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check if user owns the post (when auth is enabled)
    if (req.user && post.userId && post.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'You are not authorized to delete this post'
      });
    }

    await post.deleteOne();
    res.json({ message: 'Post deleted successfully', id: req.params.id });
  } catch (error) {
    next(error);
  }
};
