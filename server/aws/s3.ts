import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export class S3Service {
  private s3Client: S3Client;
  private bucketName: string;

  constructor() {
    this.s3Client = new S3Client({
      region: process.env.AWS_REGION || "us-east-1",
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
      },
    });
    this.bucketName = process.env.S3_BUCKET_NAME || "learnhub-content";
  }

  async uploadFile(key: string, body: Buffer, contentType: string): Promise<string> {
    const command = new PutObjectCommand({
      Bucket: this.bucketName,
      Key: key,
      Body: body,
      ContentType: contentType,
      ACL: "public-read",
    });

    await this.s3Client.send(command);
    return `https://${this.bucketName}.s3.amazonaws.com/${key}`;
  }

  async getSignedUploadUrl(key: string, contentType: string): Promise<string> {
    const command = new PutObjectCommand({
      Bucket: this.bucketName,
      Key: key,
      ContentType: contentType,
      ACL: "public-read",
    });

    return await getSignedUrl(this.s3Client, command, { expiresIn: 3600 });
  }

  async getSignedDownloadUrl(key: string): Promise<string> {
    const command = new GetObjectCommand({
      Bucket: this.bucketName,
      Key: key,
    });

    return await getSignedUrl(this.s3Client, command, { expiresIn: 3600 });
  }

  async deleteFile(key: string): Promise<void> {
    const command = new DeleteObjectCommand({
      Bucket: this.bucketName,
      Key: key,
    });

    await this.s3Client.send(command);
  }

  getPublicUrl(key: string): string {
    return `https://${this.bucketName}.s3.amazonaws.com/${key}`;
  }

  // Course-specific methods
  async uploadCourseThumbnail(courseId: string, image: Buffer): Promise<string> {
    const key = `courses/${courseId}/thumbnail.jpg`;
    return await this.uploadFile(key, image, "image/jpeg");
  }

  async uploadCourseVideo(courseId: string, lessonId: string, video: Buffer): Promise<string> {
    const key = `courses/${courseId}/lessons/${lessonId}/video.mp4`;
    return await this.uploadFile(key, video, "video/mp4");
  }

  async uploadUserAvatar(userId: string, image: Buffer): Promise<string> {
    const key = `users/${userId}/avatar.jpg`;
    return await this.uploadFile(key, image, "image/jpeg");
  }
}

export const s3Service = new S3Service();