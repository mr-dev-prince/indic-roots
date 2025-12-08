"use client";

import { useState, useCallback } from "react";

export function useUpload(folder = "memories") {
  const [state, setState] = useState({
    url: null,
    publicId: null,
    error: null,
    uploading: false,
  });

  const upload = useCallback(
    async (file) => {
      if (!file) {
        setState((s) => ({ ...s, error: "No file provided" }));
        return null;
      }

      if (!file.type.startsWith("image/")) {
        setState((s) => ({ ...s, error: "Only image files are allowed" }));
        return null;
      }

      try {
        setState({
          url: null,
          publicId: null,
          error: null,
          uploading: true,
        });

        const sigRes = await fetch("/api/cloudinary-signature");
        if (!sigRes.ok) throw new Error("Failed to get upload signature");

        const { signature, timestamp, apiKey, cloudName } = await sigRes.json();

        const formData = new FormData();
        formData.append("file", file);
        formData.append("api_key", apiKey);
        formData.append("timestamp", timestamp);
        formData.append("signature", signature);
        formData.append("folder", folder);

        const uploadRes = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
          {
            method: "POST",
            body: formData,
          }
        );

        if (!uploadRes.ok) throw new Error("Upload failed");

        const data = await uploadRes.json();

        setState({
          url: data.secure_url,
          publicId: data.public_id,
          error: null,
          uploading: false,
        });

        return {
          url: data.secure_url,
          publicId: data.public_id,
        };
      } catch (err) {
        setState({
          url: null,
          publicId: null,
          error: err.message || "Something went wrong",
          uploading: false,
        });

        return null;
      }
    },
    [folder]
  );

  return {
    upload,
    uploading: state.uploading,
    url: state.url,
    publicId: state.publicId,
    error: state.error,
  };
}
