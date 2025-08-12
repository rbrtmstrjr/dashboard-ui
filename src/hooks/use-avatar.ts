"use client";

import { useState, useEffect, useCallback } from "react";
import {
  uploadAvatar,
  getCurrentAvatarUrl,
  removeCurrentAvatar,
  type FileUploadResult,
  type FileUploadError,
} from "@/lib/file-utils";

interface UseAvatarState {
  avatarUrl: string | null;
  isUploading: boolean;
  error: FileUploadError | null;
}

interface UseAvatarActions {
  uploadNewAvatar: (file: File) => Promise<void>;
  removeAvatar: () => void;
  clearError: () => void;
}

export function useAvatar(): UseAvatarState & UseAvatarActions {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<FileUploadError | null>(null);

  // Load initial avatar on mount
  useEffect(() => {
    const currentAvatar = getCurrentAvatarUrl();
    setAvatarUrl(currentAvatar);
  }, []);

  const uploadNewAvatar = useCallback(async (file: File) => {
    setIsUploading(true);
    setError(null);

    try {
      const result: FileUploadResult = await uploadAvatar(file);

      if (result.success && result.url) {
        setAvatarUrl(result.url);
      } else if (result.error) {
        setError(result.error);
      }
    } catch {
      setError({
        code: "UNEXPECTED_ERROR",
        message: "An unexpected error occurred while uploading your avatar",
      });
    } finally {
      setIsUploading(false);
    }
  }, []);

  const removeAvatar = useCallback(() => {
    removeCurrentAvatar();
    setAvatarUrl(null);
    setError(null);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    avatarUrl,
    isUploading,
    error,
    uploadNewAvatar,
    removeAvatar,
    clearError,
  };
}
