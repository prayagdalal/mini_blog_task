import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  content: {
    type: String,
    required: [true, 'Content is required']
  },
  username: {
    type: String,
    required: [true, 'Username is required'],
    trim: true
  },
  tags: {
    type: [String],
    default: []
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for search functionality
postSchema.index({ title: 'text', tags: 'text' });

const Post = mongoose.model('Post', postSchema);

export default Post;
