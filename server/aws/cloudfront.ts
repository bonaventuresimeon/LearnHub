import { CloudFrontClient, CreateInvalidationCommand } from "@aws-sdk/client-cloudfront";

export class CloudFrontService {
  private cloudFrontClient: CloudFrontClient;
  private distributionId: string;
  private distributionDomain: string;

  constructor() {
    this.cloudFrontClient = new CloudFrontClient({
      region: process.env.AWS_REGION || "us-east-1",
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
      },
    });
    
    this.distributionId = process.env.CLOUDFRONT_DISTRIBUTION_ID || "";
    this.distributionDomain = process.env.CLOUDFRONT_DOMAIN || "cdn.learnhub.com";
  }

  async invalidateCache(paths: string[]): Promise<void> {
    if (!this.distributionId) {
      console.warn("CloudFront distribution ID not configured");
      return;
    }

    try {
      const command = new CreateInvalidationCommand({
        DistributionId: this.distributionId,
        InvalidationBatch: {
          Paths: {
            Quantity: paths.length,
            Items: paths,
          },
          CallerReference: `invalidation-${Date.now()}`,
        },
      });

      await this.cloudFrontClient.send(command);
      console.log(`CloudFront cache invalidated for paths: ${paths.join(", ")}`);
    } catch (error) {
      console.error("CloudFront invalidation error:", error);
    }
  }

  getCdnUrl(s3Key: string): string {
    return `https://${this.distributionDomain}/${s3Key}`;
  }

  // Content-specific CDN URLs
  getCourseThumbnailUrl(courseId: string): string {
    return this.getCdnUrl(`courses/${courseId}/thumbnail.jpg`);
  }

  getCourseVideoUrl(courseId: string, lessonId: string): string {
    return this.getCdnUrl(`courses/${courseId}/lessons/${lessonId}/video.mp4`);
  }

  getUserAvatarUrl(userId: string): string {
    return this.getCdnUrl(`users/${userId}/avatar.jpg`);
  }

  async invalidateCourseContent(courseId: string): Promise<void> {
    const paths = [
      `/courses/${courseId}/*`,
      `/courses/${courseId}/thumbnail.jpg`
    ];
    await this.invalidateCache(paths);
  }

  async invalidateUserContent(userId: string): Promise<void> {
    const paths = [
      `/users/${userId}/*`,
      `/users/${userId}/avatar.jpg`
    ];
    await this.invalidateCache(paths);
  }

  // Adaptive streaming support
  getAdaptiveStreamingUrl(courseId: string, lessonId: string, quality: string = "auto"): string {
    const baseUrl = this.getCdnUrl(`courses/${courseId}/lessons/${lessonId}`);
    
    if (quality === "auto") {
      return `${baseUrl}/manifest.m3u8`;
    }
    
    return `${baseUrl}/${quality}/index.m3u8`;
  }

  // Signed URLs for premium content
  async getSignedVideoUrl(courseId: string, lessonId: string, userId: string): Promise<string> {
    // In a real implementation, this would create signed CloudFront URLs
    // For now, return the regular CDN URL
    return this.getCourseVideoUrl(courseId, lessonId);
  }
}

export const cloudFrontService = new CloudFrontService();