import { LambdaClient, InvokeCommand } from "@aws-sdk/client-lambda";
import { CourseWithProgress, User } from "@shared/schema";

export class LambdaService {
  private lambdaClient: LambdaClient;

  constructor() {
    this.lambdaClient = new LambdaClient({
      region: process.env.AWS_REGION || "us-east-1",
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
      },
    });
  }

  async getPersonalizedRecommendations(user: User, enrolledCourseIds: string[]): Promise<CourseWithProgress[]> {
    const functionName = process.env.RECOMMENDATION_LAMBDA_FUNCTION || "learnhub-recommendations";

    const payload = {
      userId: user.id,
      preferences: user.preferences,
      enrolledCourseIds,
      learningHistory: {
        completedCourses: user.completedCourses,
        learningHours: user.learningHours,
        currentStreak: user.currentStreak
      }
    };

    try {
      const command = new InvokeCommand({
        FunctionName: functionName,
        Payload: JSON.stringify(payload),
      });

      const response = await this.lambdaClient.send(command);
      
      if (response.Payload) {
        const result = JSON.parse(new TextDecoder().decode(response.Payload));
        return result.recommendations || [];
      }

      return [];
    } catch (error) {
      console.error("Lambda recommendation error:", error);
      // Return fallback recommendations
      return this.getFallbackRecommendations(user, enrolledCourseIds);
    }
  }

  async analyzeUserProgress(userId: string, progressData: any): Promise<any> {
    const functionName = process.env.ANALYTICS_LAMBDA_FUNCTION || "learnhub-analytics";

    const payload = {
      userId,
      progressData,
      timestamp: new Date().toISOString()
    };

    try {
      const command = new InvokeCommand({
        FunctionName: functionName,
        Payload: JSON.stringify(payload),
      });

      const response = await this.lambdaClient.send(command);
      
      if (response.Payload) {
        return JSON.parse(new TextDecoder().decode(response.Payload));
      }

      return null;
    } catch (error) {
      console.error("Lambda analytics error:", error);
      return null;
    }
  }

  async detectSkillGaps(userId: string, completedCourses: string[]): Promise<string[]> {
    const functionName = process.env.SKILL_ANALYSIS_LAMBDA_FUNCTION || "learnhub-skill-analysis";

    const payload = {
      userId,
      completedCourses,
      timestamp: new Date().toISOString()
    };

    try {
      const command = new InvokeCommand({
        FunctionName: functionName,
        Payload: JSON.stringify(payload),
      });

      const response = await this.lambdaClient.send(command);
      
      if (response.Payload) {
        const result = JSON.parse(new TextDecoder().decode(response.Payload));
        return result.skillGaps || [];
      }

      return [];
    } catch (error) {
      console.error("Lambda skill analysis error:", error);
      return [];
    }
  }

  private getFallbackRecommendations(user: User, enrolledCourseIds: string[]): CourseWithProgress[] {
    // Simple fallback recommendations based on user preferences
    const fallbackCourses: CourseWithProgress[] = [
      {
        id: "fallback-1",
        title: "Introduction to Machine Learning",
        description: "Learn the fundamentals of ML with hands-on projects",
        instructor: "Dr. Alex Smith",
        instructorAvatar: null,
        category: "Data Science",
        difficulty: "Beginner",
        duration: 480,
        thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: 4.6,
        reviewCount: 1200,
        price: 89.99,
        tags: ["Machine Learning", "Python", "Data Science"],
        lessons: [],
        createdAt: new Date(),
        progress: 0
      }
    ];

    return fallbackCourses.filter(course => !enrolledCourseIds.includes(course.id));
  }
}

export const lambdaService = new LambdaService();