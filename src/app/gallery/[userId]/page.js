"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Plus, X } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import { useUpload } from "@/hooks/useUpload";
import MemoriesListCard from "../components/MemoriesListCard";
import { notifyError, notifySuccess } from "@/lib/toast";

const UserSpace = () => {
  const { user, isLoaded, isSignedIn } = useUser();
  const { upload, uploading } = useUpload("memories");

  const fileInputRef = useRef(null);

  const [memories, setMemories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [previewImage, setPreviewImage] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);

  const fetchMemories = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(`/api/gallery/memory/get?userId=${user.id}`);

      if (!res.ok) throw new Error("Failed to load memories");

      const data = await res.json();

      if (!data.success) throw new Error(data.error);
      notifySuccess("Memories fetched !");
      setMemories(data.data);
    } catch (err) {
      notifyError("Failed to fetch memory.");
      setError(err.message || "Unable to load memories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isSignedIn) fetchMemories();
  }, [isSignedIn]);

  const handleSelectFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPreviewFile(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  const confirmUpload = async () => {
    if (!previewFile || !user) return;

    setError(null);

    try {
      const result = await upload(previewFile);
      if (!result) throw new Error("Image upload failed");

      const res = await fetch("/api/gallery/memory/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          imageUrl: result.url,
        }),
      });

      if (!res.ok) throw new Error("Failed to save memory");
      notifySuccess("Memory added successfully !");
      setPreviewImage(null);
      setPreviewFile(null);
      fetchMemories();
    } catch (err) {
      notifyError(err.message || "Failed to save memory");
      setError(err.message || "Upload failed");
    }
  };

  if (!isLoaded || !isSignedIn) return null;

  return (
    <main className="min-h-screen bg-linear-to-br from-sky-900 via-blue-900 to-slate-900 pt-24 pb-20 text-white">
      <div className="container mx-auto px-6 md:px-12">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={handleSelectFile}
        />
        <section className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-serif font-bold">
            Your Memory Gallery
          </h1>
          <p className="mt-3 text-white/70">
            A visual diary of moments worth keeping.
          </p>
        </section>
        <section className="mb-16 bg-white/10 backdrop-blur-lg rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border border-white/40">
              <Image
                src={user.imageUrl}
                alt="avatar"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-xl font-semibold">{user.fullName}</h2>
              <p className="text-sm text-white/60">
                {memories.length} memories saved
              </p>
            </div>
          </div>
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-full flex items-center gap-2 shadow-lg disabled:opacity-60"
          >
            <Plus size={18} />
            Add Memory
          </button>
        </section>
        <div className="bg-gray-800/50 backdrop-blur-md border-2 border-gray-800 rounded-lg p-2">
          <p>Your Memories</p>
        </div>
        {error && (
          <div className="mb-8 bg-red-500/10 text-red-200 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}
        {loading ? (
          <div className="mb-8 bg-red-500/10 text-red-200 px-4 py-3 rounded-lg">
            <p className="text-white/70">Loading memories…</p>
          </div>
        ) : memories.length === 0 ? (
          <div className="mb-8 bg-red-500/10 text-red-200 px-4 py-3 rounded-lg">
            <p className="text-white/70">No memories yet.</p>
          </div>
        ) : (
          <section className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 mt-6">
            {memories.map((memory) => (
              <MemoriesListCard key={memory._id} memory={memory} />
            ))}
          </section>
        )}
      </div>
      {previewImage && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 max-w-3xl w-full mx-4 relative text-gray-800">
            <button
              onClick={() => {
                setPreviewImage(null);
                setPreviewFile(null);
              }}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
            >
              <X size={22} />
            </button>

            <h3 className="text-lg font-semibold text-center mb-4">
              Preview Memory
            </h3>

            <div className="relative w-full aspect-video rounded-xl overflow-hidden">
              <Image
                src={previewImage}
                alt="preview"
                fill
                className="object-contain"
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => {
                  setPreviewImage(null);
                  setPreviewFile(null);
                }}
                className="px-4 py-2 rounded-lg border text-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={confirmUpload}
                disabled={uploading}
                className="px-5 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-60"
              >
                {uploading ? "Uploading…" : "Upload"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default UserSpace;
