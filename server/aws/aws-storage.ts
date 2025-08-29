import { IStorage } from "../storage";
import { s3Service } from "./s3";
import { rdsService } from "./rds";
import { lambdaService } from "./lambda";
import { cloudFrontService } from "./cloudfront";
import { 
  type User, type InsertUser, type Course, type InsertCourse,
  type Enrollment, type InsertEnrollment, type Review, type InsertReview,
  type Achievement, type InsertAchievement, type UserProgress, type InsertUserProgress,
  type CourseWithProgress, type UserStats, type LearningAnalytics
} from "@shared/schema";

export class AWSStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    return await rdsService.getUser(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return await rdsService.getUserByUsername(username);
  }

  async createUser(user: InsertUser): Promise<User> {
    return await rdsService.createUser(user);
  }

  async updateUser(id: string, user: Partial<User>): Promise<User | undefined> {
    return await rdsService.updateUser(id, user);
  }

  // Courses
  async getCourses(): Promise<Course[]> {
    const courses = await rdsService.getCourses();
    
    // Replace S3 URLs with CloudFront CDN URLs for better performance
    return courses.map(course => ({
      ...course,
      thumbnail: course.thumbnail.includes('s3.amazonaws.com') 
        ? cloudFrontService.getCdnUrl(course.thumbnail.split('.com/')[1])
        : course.thumbnail
    }));
  }

  async getCourse(id: string): Promise<Course | undefined> {
    const course = await rdsService.getCourse(id);
    if (!course) return undefined;

    // Replace S3 URLs with CloudFront CDN URLs and add signed video URLs for lessons
    const enhancedCourse = {
      ...course,
      thumbnail: course.thumbnail.includes('s3.amazonaws.com') 
        ? cloudFrontService.getCdnUrl(course.thumbnail.split('.com/')[1])
        : course.thumbnail,
      lessons: course.lessons ? await Promise.all(
        course.lessons.map(async (lesson) => ({
          ...lesson,
          videoUrl: lesson.videoUrl 
            ? cloudFrontService.getCourseVideoUrl(id, lesson.id)
            : undefined
        }))
      ) : []
    };

    return enhancedCourse;
  }

  async createCourse(course: InsertCourse): Promise<Course> {
    return await rdsService.createCourse(course);
  }

  async searchCourses(query: string, category?: string): Promise<Course[]> {
    const courses = await rdsService.searchCourses(query, category);
    
    // Replace S3 URLs with CloudFront CDN URLs
    return courses.map(course => ({
      ...course,
      thumbnail: course.thumbnail.includes('s3.amazonaws.com') 
        ? cloudFrontService.getCdnUrl(course.thumbnail.split('.com/')[1])
        : course.thumbnail
    }));
  }

  async getRecommendedCourses(userId: string): Promise<CourseWithProgress[]> {
    const user = await this.getUser(userId);
    if (!user) return [];

    const enrollments = await this.getUserEnrollments(userId);
    const enrolledCourseIds = enrollments.map(e => e.courseId);

    // Use Lambda for AI-powered recommendations
    const lambdaRecommendations = await lambdaService.getPersonalizedRecommendations(user, enrolledCourseIds);
    
    if (lambdaRecommendations.length > 0) {
      // Replace S3 URLs with CloudFront CDN URLs
      return lambdaRecommendations.map(course => ({
        ...course,
        thumbnail: course.thumbnail.includes('s3.amazonaws.com') 
          ? cloudFrontService.getCdnUrl(course.thumbnail.split('.com/')[1])
          : course.thumbnail
      }));
    }

    // Fallback to RDS-based recommendations
    return await rdsService.getRecommendedCourses(userId);
  }

  // Enrollments
  async getEnrollment(userId: string, courseId: string): Promise<Enrollment | undefined> {
    return await rdsService.getEnrollment(userId, courseId);
  }

  async createEnrollment(enrollment: InsertEnrollment): Promise<Enrollment> {
    return await rdsService.createEnrollment(enrollment);
  }

  async updateEnrollment(id: string, enrollment: Partial<Enrollment>): Promise<Enrollment | undefined> {
    const result = await rdsService.updateEnrollment(id, enrollment);
    
    // Trigger Lambda analytics for progress tracking
    if (result && enrollment.progress !== undefined) {
      lambdaService.analyzeUserProgress(result.userId, {
        enrollmentId: id,
        progress: enrollment.progress,
        timeSpent: enrollment.timeSpent,
        completedLessons: enrollment.completedLessons
      }).catch(error => console.warn("Analytics tracking failed:", error));
    }

    return result;
  }

  async getUserEnrollments(userId: string): Promise<Enrollment[]> {
    return await rdsService.getUserEnrollments(userId);
  }

  // Reviews
  async getReviews(): Promise<Review[]> {
    return await rdsService.getReviews();
  }

  async getCourseReviews(courseId: string): Promise<Review[]> {
    return await rdsService.getCourseReviews(courseId);
  }

  async createReview(review: InsertReview): Promise<Review> {
    return await rdsService.createReview(review);
  }

  // Achievements
  async getUserAchievements(userId: string): Promise<Achievement[]> {
    return await rdsService.getUserAchievements(userId);
  }

  async createAchievement(achievement: InsertAchievement): Promise<Achievement> {
    return await rdsService.createAchievement(achievement);
  }

  // Analytics
  async getUserStats(userId: string): Promise<UserStats> {
    return await rdsService.getUserStats(userId);
  }

  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return await rdsService.getUserProgress(userId);
  }

  async getLearningAnalytics(userId: string): Promise<LearningAnalytics> {
    return await rdsService.getLearningAnalytics(userId);
  }

  async addUserProgress(progress: InsertUserProgress): Promise<UserProgress> {
    return await rdsService.addUserProgress(progress);
  }

  // File upload methods
  async uploadCourseThumbnail(courseId: string, imageBuffer: Buffer): Promise<string> {
    const s3Url = await s3Service.uploadCourseThumbnail(courseId, imageBuffer);
    
    // Invalidate CloudFront cache for the course
    await cloudFrontService.invalidateCourseContent(courseId);
    
    return cloudFrontService.getCourseThumbnailUrl(courseId);
  }

  async uploadCourseVideo(courseId: string, lessonId: string, videoBuffer: Buffer): Promise<string> {
    const s3Url = await s3Service.uploadCourseVideo(courseId, lessonId, videoBuffer);
    
    // Invalidate CloudFront cache for the course
    await cloudFrontService.invalidateCourseContent(courseId);
    
    return cloudFrontService.getCourseVideoUrl(courseId, lessonId);
  }

  async uploadUserAvatar(userId: string, imageBuffer: Buffer): Promise<string> {
    const s3Url = await s3Service.uploadUserAvatar(userId, imageBuffer);
    
    // Invalidate CloudFront cache for the user
    await cloudFrontService.invalidateUserContent(userId);
    
    return cloudFrontService.getUserAvatarUrl(userId);
  }

  async getSignedUploadUrl(key: string, contentType: string): Promise<string> {
    return await s3Service.getSignedUploadUrl(key, contentType);
  }
}

export const awsStorage = new AWSStorage();