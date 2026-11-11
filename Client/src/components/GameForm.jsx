
import React, { useState, useEffect, useRef } from "react";
import { createGame } from "../api/gameApi.js";

import {
  Gamepad2,
  Image as ImageIcon,
  Upload,
  X,
  CheckCircle,
  AlertCircle,
  Loader2,
  Sparkles,
} from "lucide-react";

const GLASS = {
  background: "rgba(15,18,36,0.95)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "1px solid rgba(255,255,255,0.12)",
};

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

const GameForm = ({
  onGameCreated,
  onClose,
  isEmbedded = false,
}) => {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");

  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const [isSlugManual, setIsSlugManual] = useState(false);

  const fileInputRef = useRef(null);

  // Revoke old preview URLs to avoid memory leaks
  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  // Generate slug automatically from game name
  const handleNameChange = (e) => {
    const val = e.target.value;

    setName(val);

    if (!isSlugManual) {
      const generatedSlug = val
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");

      setSlug(generatedSlug);
    }
  };

  // Allow organizer to manually edit slug
  const handleSlugChange = (e) => {
    setSlug(e.target.value);
    setIsSlugManual(true);
  };

  // Validate and select image
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Only JPG, PNG, WEBP, and GIF images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    setImage(file);
    setImagePreview(URL.createObjectURL(file));

    setError(null);
    setSuccess(null);
  };

  // Remove selected image
  const removeImage = () => {
    setImage(null);
    setImagePreview(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Reset complete form
  const resetForm = () => {
    setName("");
    setSlug("");

    setImage(null);
    setImagePreview(null);

    setIsSlugManual(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Submit game details and image
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !slug.trim() || !image) {
      setError(
        "Game Name, Slug, and Cover Image are required."
      );
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const formData = new FormData();

      formData.append("name", name.trim());
      formData.append("slug", slug.trim());
      formData.append("image", image);

      // Send multipart/form-data request
      const response = await createGame(formData);

      // Adjust this according to your backend response structure.
      const createdGame =
        response?.data?.data ??
        response?.data ??
        response;

      if (!createdGame?._id) {
        throw new Error(
          "Game created, but the server response is missing the game data."
        );
      }

      setSuccess("Game & Cover Image uploaded successfully!");

      // Notify parent component
      if (onGameCreated) {
        onGameCreated(createdGame);
      }

      // Reset form after successful creation
      resetForm();

    } catch (err) {
      console.error("Failed to create game:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Failed to create game."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`w-full max-w-xl mx-auto rounded-2xl p-6 sm:p-8 text-white shadow-2xl relative ${
        isEmbedded ? "" : "my-4"
      }`}
      style={GLASS}
    >
      {/* Close Button */}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          className="absolute top-4 right-4 p-2 rounded-xl text-white/50 hover:text-white bg-white/5 hover:bg-white/10 transition-colors disabled:opacity-50"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-400">
          <Gamepad2 className="w-6 h-6" />
        </div>

        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Create Game & Upload Cover Image
            <Sparkles className="w-4 h-4 text-purple-400" />
          </h3>

          <p className="text-xs text-white/50">
            Register a new game title and upload artwork to Cloudinary
          </p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-red-400 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-2.5 text-emerald-400 text-sm">
          <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{success}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Game Name */}
        <div>
          <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <Gamepad2 className="w-3.5 h-3.5 text-purple-400" />
            Game Name
            <span className="text-red-400">*</span>
          </label>

          <input
            type="text"
            value={name}
            onChange={handleNameChange}
            placeholder="e.g. Valorant, League of Legends"
            required
            disabled={loading}
            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-white/20"
          />
        </div>

        {/* Slug */}
        <div>
          <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1.5">
            Slug / Identifier
            <span className="text-red-400 ml-1">*</span>
          </label>

          <input
            type="text"
            value={slug}
            onChange={handleSlugChange}
            placeholder="e.g. valorant"
            required
            disabled={loading}
            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-white/20 font-mono text-xs"
          />
        </div>

        {/* Game Image */}
        <div>
          <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-blue-400" />
            Game Cover / Banner Image
            <span className="text-red-400">*</span>
          </label>

          {imagePreview ? (
            <div className="relative rounded-xl overflow-hidden border border-white/15 bg-black/60 group">

              <img
                src={imagePreview}
                alt="Selected game preview"
                className="w-full h-40 object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end justify-between p-3">

                <span className="text-xs text-white/80 font-mono truncate max-w-[80%]">
                  {image?.name}
                </span>

                <button
                  type="button"
                  onClick={removeImage}
                  disabled={loading}
                  className="p-1.5 rounded-lg bg-red-500/80 hover:bg-red-500 text-white transition-colors"
                  title="Remove Image"
                >
                  <X className="w-4 h-4" />
                </button>

              </div>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-white/15 hover:border-purple-500/50 rounded-xl cursor-pointer bg-black/30 hover:bg-black/50 transition-all group">

              <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">

                <Upload className="w-8 h-8 mb-2 text-white/40 group-hover:text-purple-400 transition-colors" />

                <p className="text-xs font-medium text-white/70 mb-1">
                  <span className="text-purple-400 font-semibold">
                    Click to upload
                  </span>
                  {" "}or drag and drop
                </p>

                <p className="text-[10px] text-white/40">
                  PNG, JPG, WEBP or GIF (Max 5MB)
                </p>

              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageChange}
                className="hidden"
                required
                disabled={loading}
              />

            </label>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-white/10">

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-white/70 hover:text-white bg-white/5 hover:bg-white/10 transition-colors border border-white/10 disabled:opacity-50"
            >
              Cancel
            </button>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 transition-all shadow-[0_0_15px_rgba(139,92,246,0.4)] disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Uploading & Creating...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4" />
                Create Game & Save Image
              </>
            )}
          </button>

        </div>
      </form>
    </div>
  );
};

export default GameForm;
