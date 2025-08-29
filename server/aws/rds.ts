import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { 
  users, courses, enrollments, reviews, achievements, userProgress,
  type User, type Course, type Enrollment, type Review, type Achievement, type UserProgress,
  type InsertUser, type InsertCourse, type InsertEnrollment, type InsertReview, 
  type InsertAchievement, type InsertUserProgress,
  type CourseWithProgress, type UserStats, type LearningAnalytics
} from "@shared/schema";
import { sql, eq, and, like, or, desc } from "drizzle-orm";

export class RDSService {
  private db: ReturnType<typeof drizzle>;

  constructor() {
    const connectionString = process.env.DATABASE_URL || 
      `postgresql://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`;
    
    const client = postgres(connectionString);
    this.db = drizzle(client);
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const result = await this.db.insert(users).values({
      ...user,
      avatar: user.avatar || null,
      preferences: user.preferences || null,
      enrolledCourses: 0,
      completedCourses: 0,
      learningHours: 0,
      currentStreak: 0,
    }).returning();
    return result[0];
  }

  async updateUser(id: string, updateData: Partial<User>): Promise<User | undefined> {
    const result = await this.db.update(users).set(updateData).where(eq(users.id, id)).returning();
    return result[0];
  }

  // Courses
  async getCourses(): Promise<Course[]> {
    return await this.db.select().from(courses).orderBy(desc(courses.createdAt));
  }

  async getCourse(id: string): Promise<Course | undefined> {
    const result = await this.db.select().from(courses).where(eq(courses.id, id)).limit(1);
    return result[0];
  }

  async createCourse(course: InsertCourse): Promise<Course> {
    const result = await this.db.insert(courses).values({
      ...course,
      instructorAvatar: course.instructorAvatar || null,
      price: course.price || null,
      rating: 0,
      reviewCount: 0,
    }).returning();
    return result[0];
  }

  async searchCourses(query: string, category?: string): Promise<Course[]> {
    let whereConditions = [];

    if (query) {
      whereConditions.push(
        or(
          like(courses.title, `%${query}%`),
          like(courses.description, `%${query}%`),
          like(courses.instructor, `%${query}%`)
        )
      );
    }

    if (category) {
      whereConditions.push(eq(courses.category, category));
    }

    const whereClause = whereConditions.length > 0 ? and(...whereConditions) : undefined;

    return await this.db.select().from(courses)
      .where(whereClause)
      .orderBy(desc(courses.rating));
  }

  async getRecommendedCourses(userId: string): Promise<CourseWithProgress[]> {
    // Get user preferences
    const user = await this.getUser(userId);
    
    // Get enrolled course IDs
    const userEnrollments = await this.getUserEnrollments(userId);
    const enrolledCourseIds = userEnrollments.map(e => e.courseId);

    // Build query based on preferences
    let whereConditions = [];
    
    if (enrolledCourseIds.length > 0) {
      whereConditions.push(sql`${courses.id} NOT IN ${enrolledCourseIds}`);
    }

    if (user?.preferences?.categories?.length) {
      whereConditions.push(sql`${courses.category} = ANY(${user.preferences.categories})`);
    }

    const whereClause = whereConditions.length > 0 ? and(...whereConditions) : undefined;

    const recommendedCourses = await this.db.select().from(courses)
      .where(whereClause)
      .orderBy(desc(courses.rating))
      .limit(6);

    return recommendedCourses.map(course => ({
      ...course,
      progress: 0
    }));
  }

  // Enrollments
  async getEnrollment(userId: string, courseId: string): Promise<Enrollment | undefined> {
    const result = await this.db.select().from(enrollments)
      .where(and(eq(enrollments.userId, userId), eq(enrollments.courseId, courseId)))
      .limit(1);
    return result[0];
  }

  async createEnrollment(enrollment: InsertEnrollment): Promise<Enrollment> {
    const result = await this.db.insert(enrollments).values({
      ...enrollment,
      progress: 0,
      completedLessons: [],
      currentLessonId: null,
      timeSpent: 0,
      completed: false,
    }).returning();
    return result[0];
  }

  async updateEnrollment(id: string, updateData: Partial<Enrollment>): Promise<Enrollment | undefined> {
    const result = await this.db.update(enrollments).set({
      ...updateData,
      lastAccessed: new Date(),
    }).where(eq(enrollments.id, id)).returning();
    return result[0];
  }

  async getUserEnrollments(userId: string): Promise<Enrollment[]> {
    return await this.db.select().from(enrollments)
      .where(eq(enrollments.userId, userId))
      .orderBy(desc(enrollments.lastAccessed));
  }

  // Reviews
  async getReviews(): Promise<Review[]> {
    return await this.db.select().from(reviews).orderBy(desc(reviews.createdAt));
  }

  async getCourseReviews(courseId: string): Promise<Review[]> {
    return await this.db.select().from(reviews)
      .where(eq(reviews.courseId, courseId))
      .orderBy(desc(reviews.createdAt));
  }

  async createReview(review: InsertReview): Promise<Review> {
    const result = await this.db.insert(reviews).values({
      ...review,
      comment: review.comment || null,
      helpful: 0,
    }).returning();
    return result[0];
  }

  // Achievements
  async getUserAchievements(userId: string): Promise<Achievement[]> {
    return await this.db.select().from(achievements)
      .where(eq(achievements.userId, userId))
      .orderBy(desc(achievements.earnedAt));
  }

  async createAchievement(achievement: InsertAchievement): Promise<Achievement> {
    const result = await this.db.insert(achievements).values(achievement).returning();
    return result[0];
  }

  // Analytics
  async getUserStats(userId: string): Promise<UserStats> {
    const user = await this.getUser(userId);
    if (!user) {
      return {
        enrolledCourses: 0,
        completedCourses: 0,
        learningHours: 0,
        currentStreak: 0
      };
    }

    return {
      enrolledCourses: user.enrolledCourses || 0,
      completedCourses: user.completedCourses || 0,
      learningHours: user.learningHours || 0,
      currentStreak: user.currentStreak || 0
    };
  }

  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return await this.db.select().from(userProgress)
      .where(eq(userProgress.userId, userId))
      .orderBy(userProgress.date);
  }

  async getLearningAnalytics(userId: string): Promise<LearningAnalytics> {
    // For now, return mock data similar to the in-memory implementation
    // In a real implementation, this would aggregate data from the database
    const weeklyProgress = [
      { day: "Mon", minutes: 120 },
      { day: "Tue", minutes: 160 },
      { day: "Wed", minutes: 90 },
      { day: "Thu", minutes: 180 },
      { day: "Fri", minutes: 140 },
      { day: "Sat", minutes: 40 },
      { day: "Sun", minutes: 60 }
    ];

    const skillsProgress = [
      { skill: "React Development", progress: 85, color: "primary" },
      { skill: "Python Programming", progress: 72, color: "accent" },
      { skill: "UI/UX Design", progress: 68, color: "secondary" },
      { skill: "Data Analysis", progress: 45, color: "yellow" }
    ];

    const totalTimeThisWeek = weeklyProgress.reduce((sum, day) => sum + day.minutes, 0);
    const averagePerDay = totalTimeThisWeek / 7;

    return {
      weeklyProgress,
      skillsProgress,
      totalTimeThisWeek,
      averagePerDay: Math.round(averagePerDay * 10) / 10,
      weeklyGrowth: 15
    };
  }

  async addUserProgress(progress: InsertUserProgress): Promise<UserProgress> {
    const result = await this.db.insert(userProgress).values({
      ...progress,
      minutesLearned: progress.minutesLearned || 0,
      lessonsCompleted: progress.lessonsCompleted || 0,
      coursesStarted: progress.coursesStarted || 0,
      coursesCompleted: progress.coursesCompleted || 0,
    }).returning();
    return result[0];
  }
}

export const rdsService = new RDSService();