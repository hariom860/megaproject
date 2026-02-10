import React, { useState, useEffect } from 'react';
import Container from '../Components/container/Container';
import PostCard from '../Components/PostCard';
import authService from '../appwrite/auth/auth';

function AllPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await authService.getPosts();
        if (response && Array.isArray(response)) {
          setPosts(response);
        } else if (response?.documents) {
          setPosts(response.documents);
        } else {
          setPosts([]);
        }
      } catch (err) {
        setError('Failed to load posts');
        console.error('Error fetching posts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="w-full py-8">
      <Container>
        {loading && <p className="text-center">Loading posts...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}
        <div className="flex flex-wrap">
          {posts.map((post) => (
            <div key={post.$id} className="p-2 w-full sm:w-1/2 md:w-1/3 lg:w-1/4">
              <PostCard {...post} />
            </div>
          ))}
          {!loading && posts.length === 0 && (
            <p className="text-center w-full">No posts available.</p>
          )}
        </div>
      </Container>
    </div>
  );
}

export default AllPosts;
