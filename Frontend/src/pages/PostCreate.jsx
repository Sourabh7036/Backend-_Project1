import { useEffect, useState } from "react";
import { creatPost } from "../api/postApi";
import { useNavigate } from "react-router-dom";

export const PostCreate = () => {
  const navigate = useNavigate();
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0] ?? null;
    setImage(selectedFile);

    if (!selectedFile) {
      setPreviewUrl("");
      return;
    }

    const url = URL.createObjectURL(selectedFile);
    setPreviewUrl(url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("image", image);
    formData.append("caption", caption);
    console.log(image, caption);
    console.log(formData);

    try {
      const result = await creatPost(formData);
      console.log(result);
      setImage(null);
      setCaption("");
      navigate("/");
       
    } catch (err) {
      console.log(err, "Error getting during the upload the form");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-6 py-10">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-[2rem] bg-slate-900/90 p-8 shadow-2xl ring-1 ring-slate-700/70 backdrop-blur-xl">
        <div className="flex">
          <div>
            <p className="mb-2 text-sm uppercase tracking-[0.35em] text-cyan-300/90">
              New post studio
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
              Create a polished social post
            </h1>
          </div>
          <div className="flex flex-col gap-4 mb-10">
            <p className="mt-4 max-w-2xl text-slate-300">
              Add an image and write a captivating caption. This interface is
              designed to help you publish clean, modern posts with confidence.
            </p>

            <div className="rounded-3xl bg-slate-800/80 p-6 text-center ring-1 ring-slate-700/80">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
                Quick tip
              </p>
              <p className="mt-3 text-lg font-medium text-slate-100">
                Select a high-quality image and keep the caption concise.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3 rounded-3xl border border-slate-700/80 bg-slate-950/70 p-5 shadow-inner shadow-slate-950/20">
            <label
              className="block text-sm font-medium text-slate-200"
              htmlFor="image"
            >
              Upload an image
            </label>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <label
                htmlFor="image"
                className="inline-flex cursor-pointer items-center justify-center rounded-2xl border border-cyan-500/50 bg-slate-900 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:border-cyan-400 hover:bg-cyan-500/10"
              >
                Choose file
              </label>
              <span className="text-sm text-slate-400">
                {image ? image.name : "No image selected"}
              </span>
            </div>
            <input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
            />
            {previewUrl ? (
              <div className="overflow-hidden rounded-3xl border border-slate-700/80 bg-slate-950/80 p-2">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="h-72 w-full object-cover transition duration-300 hover:scale-[1.01]"
                />
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-700/80 bg-slate-950/70 p-6 text-center text-slate-500">
                Image preview will appear here.
              </div>
            )}
          </div>

          <div className="space-y-3 rounded-3xl border border-slate-700/80 bg-slate-950/70 p-5">
            <label
              className="block text-sm font-medium text-slate-200"
              htmlFor="caption"
            >
              Caption
            </label>
            <textarea
              id="caption"
              rows={6}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write a caption that tells a story or adds context to your image."
              className="min-h-[160px] w-full resize-none rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-4 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
            />
            <p className="text-right text-xs text-slate-500">
              {caption.length} / 220 characters
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
            <div>
              <p className="text-sm text-slate-400">
                Ready to publish your post?
              </p>
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
            >
              Submit post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
