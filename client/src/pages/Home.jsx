import { useState } from 'react';
import PostForm from '../components/PostForm';
import PostList from '../components/PostList';

const Home = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handlePostCreated = () => {
    setRefreshKey(prev => prev + 1);
  };

  const handlePostDeleted = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="home-container">
      <PostForm onPostCreated={handlePostCreated} />
      <PostList refresh={refreshKey} onPostDeleted={handlePostDeleted} />
    </div>
  );
};

export default Home;
