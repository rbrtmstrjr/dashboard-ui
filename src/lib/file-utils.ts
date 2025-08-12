/**
 * File Upload Utilities
 * Handles file validation, processing, and upload logic
 */

export interface FileUploadError {
  code: string;
  message: string;
}

export interface FileUploadResult {
  success: boolean;
  url?: string;
  error?: FileUploadError;
}

// File size limits (in bytes)
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const MAX_WIDTH = 800;
export const MAX_HEIGHT = 800;

// Allowed file types
export const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

/**
 * Validates if a file is a valid image for avatar upload
 */
export function validateImageFile(file: File): FileUploadError | null {
  // Check file type
  if (!ALLOWED_TYPES.includes(file.type)) {
    return {
      code: "INVALID_TYPE",
      message: "Please upload a valid image file (JPEG, PNG, WebP, or GIF)",
    };
  }

  // Check file size
  if (file.size > MAX_FILE_SIZE) {
    return {
      code: "FILE_TOO_LARGE",
      message: `File size must be less than ${MAX_FILE_SIZE / (1024 * 1024)}MB`,
    };
  }

  return null;
}

/**
 * Validates image dimensions
 */
export function validateImageDimensions(
  width: number,
  height: number
): FileUploadError | null {
  if (width > MAX_WIDTH || height > MAX_HEIGHT) {
    return {
      code: "DIMENSIONS_TOO_LARGE",
      message: `Image dimensions must be less than ${MAX_WIDTH}x${MAX_HEIGHT}px`,
    };
  }

  return null;
}

/**
 * Resizes an image to fit within maximum dimensions while maintaining aspect ratio
 */
export function resizeImage(
  file: File,
  maxWidth: number = MAX_WIDTH,
  maxHeight: number = MAX_HEIGHT,
  quality: number = 0.8
): Promise<{ blob: Blob; width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.onload = () => {
      // Calculate new dimensions
      let { width, height } = img;
      const aspectRatio = width / height;

      if (width > maxWidth) {
        width = maxWidth;
        height = width / aspectRatio;
      }

      if (height > maxHeight) {
        height = maxHeight;
        width = height * aspectRatio;
      }

      // Set canvas dimensions
      canvas.width = width;
      canvas.height = height;

      // Draw and resize image
      ctx?.drawImage(img, 0, 0, width, height);

      // Convert to blob
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve({ blob, width, height });
          } else {
            reject(new Error("Failed to process image"));
          }
        },
        file.type,
        quality
      );
    };

    img.onerror = () => {
      reject(new Error("Failed to load image"));
    };

    img.src = URL.createObjectURL(file);
  });
}

/**
 * Generates a unique filename for uploaded avatars
 */
export function generateAvatarFilename(originalName: string): string {
  const timestamp = Date.now();
  const randomString = Math.random().toString(36).substring(2, 8);
  const extension = originalName.split(".").pop() || "jpg";
  return `avatar-${timestamp}-${randomString}.${extension}`;
}

/**
 * Simulates avatar upload (since we're frontend-only)
 * In a real app, this would upload to a cloud storage service
 */
export async function uploadAvatar(file: File): Promise<FileUploadResult> {
  try {
    // Validate file
    const validationError = validateImageFile(file);
    if (validationError) {
      return { success: false, error: validationError };
    }

    // Resize image if needed
    const { blob, width, height } = await resizeImage(file);

    // Validate dimensions
    const dimensionError = validateImageDimensions(width, height);
    if (dimensionError) {
      return { success: false, error: dimensionError };
    }

    // Generate filename (for future backend integration)
    generateAvatarFilename(file.name);

    // Simulate upload delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Create object URL (simulating uploaded file URL)
    const url = URL.createObjectURL(blob);

    // Store in localStorage for persistence (frontend-only simulation)
    try {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          localStorage.setItem("user-avatar", reader.result);
        }
      };
      reader.readAsDataURL(blob);
    } catch (error) {
      console.warn("Failed to store avatar in localStorage:", error);
    }

    return {
      success: true,
      url: url,
    };
  } catch (error) {
    return {
      success: false,
      error: {
        code: "UPLOAD_FAILED",
        message:
          error instanceof Error ? error.message : "Failed to upload avatar",
      },
    };
  }
}

/**
 * Gets the current user avatar URL from localStorage
 */
export function getCurrentAvatarUrl(): string | null {
  try {
    return localStorage.getItem("user-avatar");
  } catch {
    return null;
  }
}

/**
 * Removes the current user avatar
 */
export function removeCurrentAvatar(): void {
  try {
    localStorage.removeItem("user-avatar");
  } catch {
    // Silently fail
  }
}
