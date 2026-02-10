import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Button from "../Components/Button";
import Container from "../Components/container/Container";
import parse from "html-react-parser";
import { useSelector } from "react-redux";
import service from "../appwrite/auth/config";

export default function Post() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();

  const userData = useSelector((state) => state.auth.userData);
  const isAuthor = post && userData ? post.userid === userData.$id : false;

  useEffect(() => {
    if (!slug) {
      navigate("/");
      return;
    }

    const fetchPost = async () => {
      try {
        setLoading(true);
        const postData = await service.getPost(slug);

        if (!postData) {
          navigate("/");
          return;
        }

        setPost(postData);
        setError(null);
      } catch (error) {
        console.error("Error loading post:", error);
        setError("Failed to load post. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug, navigate]);

  const deletePost = async () => {
    try {
      const status = await service.deletePost(post.$id);
      if (status) {
        await service.deleteFile(post.featuredImage);
        navigate("/");
      }
    } catch (error) {
      console.error("Error deleting post:", error);
      alert("Failed to delete post. Please try again.");
    }
  };

  if (loading) {
    return (
      <Container>
        <div className="py-8 text-center">Loading post...</div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <div className="py-8 text-center text-red-500">{error}</div>
      </Container>
    );
  }

  if (!post) {
    return (
      <Container>
        <div className="py-8 text-center">Post not found</div>
      </Container>
    );
  }

  // Declare previewUrl here, so it can be used in JSX
  const previewUrl = post.featuredImage ? service.getFilePreview(post.featuredImage) : null;
  console.log("Featured image fileId:", post.featuredImage);
  console.log("Image preview URL:", previewUrl);

  return (
    <div className="py-8">
      <Container>
        <div className="w-full flex justify-center mb-4 relative border rounded-xl p-2">
          {previewUrl ? (
            <img
              src={previewUrl}
              alt={post.title}
              className="rounded-xl max-h-96 object-contain"
              onError={(e) => {
                console.error("Image failed to load", e);
                e.target.style.display = "none";
              }}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-48 bg-gray-100 flex items-center justify-center rounded-xl">
              <p className="text-gray-500">No image available</p>
            </div>
          )}

          {isAuthor && (
            <div className="absolute right-6 top-6">
              <Link to={`/edit-post/${post.$id}`}>
                <Button bgColor="bg-green-500" className="mr-3">
                  Edit
                </Button>
              </Link>
              <Button bgColor="bg-red-500" onClick={deletePost}>
                Delete
              </Button>
            </div>
          )}
        </div>

        <div className="w-full mb-6">
          <h1 className="text-2xl font-bold">{post.title}</h1>
        </div>

        <div className="browser-css">
          {parse(post.content || "<p>No content available</p>")}
        </div>
      </Container>
    </div>
  );
}
