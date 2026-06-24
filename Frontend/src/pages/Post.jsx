import { useEffect, useState } from "react";
import { getPosts } from "../api/postApi";
import { useNavigate } from "react-router-dom";

export const Post = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [likes, setLikes] = useState({});

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await getPosts();
        const data = response?.posts ?? [];
        setPosts(data);
        // initialize likes state for fetched posts
        const initialLikes = {};
        data.forEach((p) => {
          initialLikes[p._id] = false;
        });
        setLikes(initialLikes);
      } catch (err) {
        console.log(err, "getting error");
      }
    };
    fetchPosts();
  }, []);

  const toggleLike = (id) => {
    setLikes((s) => ({ ...s, [id]: !s[id] }));
  };

  if (!posts || posts.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-200 p-8">
        <div className="text-center">
          <h3 className="mb-2 text-xl font-semibold">No posts yet</h3>
          <p className="text-sm text-slate-400">
            There are no posts to display right now.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-12 text-slate-100">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-semibold">Recent Posts</h2>
          <p className="text-sm text-slate-400">
            Curated feed of recent activity
          </p>
          <button
            className="border p-4 bg-blue-700 text-black rounded-lg cursor-pointer"
            onClick={() => navigate("/create")}
          >
            Create Post
          </button>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post._id}
              className="overflow-hidden rounded-2xl bg-slate-900/60 ring-1 ring-slate-700/60 shadow-lg"
            >
              <div className="relative h-44 w-full">
                <img
                  src={post.image}
                  alt={post.caption}
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-4 top-4 flex items-center gap-3 rounded-full bg-slate-900/60 px-3 py-1 backdrop-blur">
                  <div className="h-8 w-8 rounded-full bg-slate-700/50" />
                  <div>
                    <p className="text-sm font-medium">
                      {post.user?.name ?? "Unknown"}
                    </p>
                    <p className="text-xs text-slate-300">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <p className="mb-4 text-slate-200">{post.caption}</p>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleLike(post._id)}
                      aria-pressed={likes[post._id]}
                      className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition hover:bg-slate-800"
                    >
                      <span
                        className={`text-pink-400 ${likes[post._id] ? "text-pink-300" : "text-slate-300"}`}
                      >
                        {likes[post._id] ? "♥" : "♡"}
                      </span>
                      <span className="text-slate-300">
                        {likes[post._id] ? "Liked" : "Like"}
                      </span>
                    </button>
                    <button className="text-sm text-slate-400 hover:text-slate-200">
                      Share
                    </button>
                  </div>

                  <button className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm hover:bg-cyan-400">
                    View
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
