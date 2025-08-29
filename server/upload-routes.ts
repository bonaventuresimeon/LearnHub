import type { Express } from "express";
import multer from "multer";
import { awsStorage } from "./aws/aws-storage";

// Configure multer for handling file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB limit
  },
  fileFilter: (req, file, cb) => {
    // Allow images for thumbnails and avatars
    if (file.fieldname === 'thumbnail' || file.fieldname === 'avatar') {
      if (file.mimetype.startsWith('image/')) {
        cb(null, true);
      } else {
        cb(new Error('Only image files are allowed for thumbnails and avatars'));
      }
    }
    // Allow videos for course content
    else if (file.fieldname === 'video') {
      if (file.mimetype.startsWith('video/')) {
        cb(null, true);
      } else {
        cb(new Error('Only video files are allowed for course content'));
      }
    }
    else {
      cb(new Error('Invalid field name'));
    }
  }
});

export function registerUploadRoutes(app: Express) {
  // Upload course thumbnail
  app.post("/api/courses/:courseId/thumbnail", upload.single('thumbnail'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const { courseId } = req.params;
      const thumbnailUrl = await awsStorage.uploadCourseThumbnail(courseId, req.file.buffer);

      res.json({ 
        message: "Thumbnail uploaded successfully",
        url: thumbnailUrl 
      });
    } catch (error) {
      console.error("Thumbnail upload error:", error);
      res.status(500).json({ message: "Failed to upload thumbnail" });
    }
  });

  // Upload course video
  app.post("/api/courses/:courseId/lessons/:lessonId/video", upload.single('video'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const { courseId, lessonId } = req.params;
      const videoUrl = await awsStorage.uploadCourseVideo(courseId, lessonId, req.file.buffer);

      res.json({ 
        message: "Video uploaded successfully",
        url: videoUrl 
      });
    } catch (error) {
      console.error("Video upload error:", error);
      res.status(500).json({ message: "Failed to upload video" });
    }
  });

  // Upload user avatar
  app.post("/api/users/:userId/avatar", upload.single('avatar'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const { userId } = req.params;
      const avatarUrl = await awsStorage.uploadUserAvatar(userId, req.file.buffer);

      res.json({ 
        message: "Avatar uploaded successfully",
        url: avatarUrl 
      });
    } catch (error) {
      console.error("Avatar upload error:", error);
      res.status(500).json({ message: "Failed to upload avatar" });
    }
  });

  // Get signed upload URL for direct client uploads
  app.post("/api/upload/signed-url", async (req, res) => {
    try {
      const { key, contentType } = req.body;

      if (!key || !contentType) {
        return res.status(400).json({ message: "Key and contentType are required" });
      }

      const signedUrl = await awsStorage.getSignedUploadUrl(key, contentType);

      res.json({ 
        message: "Signed URL generated successfully",
        uploadUrl: signedUrl,
        key 
      });
    } catch (error) {
      console.error("Signed URL generation error:", error);
      res.status(500).json({ message: "Failed to generate signed URL" });
    }
  });
}