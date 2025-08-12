"use client";

import * as React from "react";
import { useState, useRef, useCallback } from "react";
import { Camera, Upload, X, AlertCircle, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useAvatar } from "@/hooks/use-avatar";
import { cn } from "@/utils/cn";

interface AvatarUploadProps {
  currentAvatar?: string;
  fallbackText?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeClasses = {
  sm: "h-16 w-16",
  md: "h-24 w-24",
  lg: "h-32 w-32",
  xl: "h-40 w-40",
};

export function AvatarUpload({
  currentAvatar,
  fallbackText = "JD",
  size = "xl",
  className,
}: AvatarUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [showRemoveDialog, setShowRemoveDialog] = useState(false);

  const {
    avatarUrl,
    isUploading,
    error,
    uploadNewAvatar,
    removeAvatar,
    clearError,
  } = useAvatar();

  // Use the hook's avatar URL, fallback to prop, then to null
  const displayAvatar = avatarUrl || currentAvatar || null;

  const handleFileSelect = useCallback(
    (file: File) => {
      if (file) {
        uploadNewAvatar(file);
      }
    },
    [uploadNewAvatar]
  );

  const handleFileInputChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        handleFileSelect(file);
      }
      // Reset input value to allow selecting the same file again
      event.target.value = "";
    },
    [handleFileSelect]
  );

  const handleDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      setIsDragOver(false);

      const files = Array.from(event.dataTransfer.files);
      const file = files[0];

      if (file && file.type.startsWith("image/")) {
        handleFileSelect(file);
      }
    },
    [handleFileSelect]
  );

  const handleUploadClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleRemoveClick = useCallback(() => {
    setShowRemoveDialog(true);
  }, []);

  const confirmRemove = useCallback(() => {
    removeAvatar();
    setShowRemoveDialog(false);
  }, [removeAvatar]);

  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      {/* Avatar Display */}
      <div
        className={cn(
          "relative group cursor-pointer",
          sizeClasses[size],
          isDragOver && "ring-2 ring-[var(--color-lime-500)] ring-offset-2"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleUploadClick}
      >
        <Avatar className={cn("h-full w-full", isUploading && "opacity-50")}>
          <AvatarImage src={displayAvatar || undefined} alt="Profile picture" />
          <AvatarFallback className="text-lg font-semibold">
            {fallbackText}
          </AvatarFallback>
        </Avatar>

        {/* Upload Overlay */}
        <div
          className={cn(
            "absolute inset-0 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity",
            isDragOver && "opacity-100",
            isUploading && "opacity-100"
          )}
        >
          {isUploading ? (
            <Loader2 className="h-6 w-6 text-white animate-spin" />
          ) : (
            <Camera className="h-6 w-6 text-white" />
          )}
        </div>

        {/* Remove Button */}
        {displayAvatar && !isUploading && (
          <Button
            variant="destructive"
            size="icon"
            className="absolute -top-2 -right-2 h-8 w-8 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.stopPropagation();
              handleRemoveClick();
            }}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Upload Instructions */}
      <div className="text-center">
        <p className="text-sm text-[var(--text-secondary)] mb-2">
          {isDragOver ? "Drop image here" : "Click to upload or drag and drop"}
        </p>
        <p className="text-xs text-[var(--text-muted)]">
          PNG, JPG, WebP or GIF (max 5MB)
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleUploadClick}
          disabled={isUploading}
          className="flex items-center gap-2"
        >
          <Upload className="h-4 w-4" />
          {isUploading ? "Uploading..." : "Upload Photo"}
        </Button>

        {displayAvatar && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRemoveClick}
            disabled={isUploading}
            className="text-[var(--color-error-600)] hover:text-[var(--color-error-700)] hover:bg-[var(--status-error-bg)]"
          >
            Remove
          </Button>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-[var(--status-error-bg)] border border-[var(--status-error-border)] text-[var(--status-error-text)] max-w-md">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium">Upload Failed</p>
            <p className="text-xs">{error.message}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={clearError}
            className="h-6 w-6 text-[var(--status-error-text)] hover:bg-[var(--status-error-text)]/10"
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileInputChange}
        className="hidden"
        aria-label="Upload avatar image"
      />

      {/* Remove Confirmation Dialog */}
      <AlertDialog open={showRemoveDialog} onOpenChange={setShowRemoveDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove Profile Picture</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove your profile picture? This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmRemove}
              className="bg-[var(--btn-destructive-bg)] text-[var(--btn-destructive-text)] hover:bg-[var(--btn-destructive-hover)]"
            >
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
