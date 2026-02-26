import { useAuth } from '../context/AuthContext';

const PostItem = ({ post, onDelete }) => {
  const { user } = useAuth();

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      onDelete(post._id);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const canDelete = !post.userId || (user && post.userId === user._id);

  return (
    <div className="post-item">
      <div className="post-header">
        <h3>{post.title}</h3>
        {canDelete && (
          <button onClick={handleDelete} className="delete-btn" title="Delete post">
            ✕
          </button>
        )}
      </div>

      <div className="post-content">
        <p>{post.content}</p>
      </div>

      <div className="post-meta">
        <div className="post-author">
          <strong>By:</strong> {post.username}
        </div>
        <div className="post-date">
          {formatDate(post.createdAt)}
        </div>
      </div>

      {post.tags && post.tags.length > 0 && (
        <div className="post-tags">
          {post.tags.map((tag, index) => (
            <span key={index} className="tag">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default PostItem;
