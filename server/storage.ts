import { 
  type User, 
  type InsertUser, 
  type Course, 
  type InsertCourse,
  type Enrollment,
  type InsertEnrollment,
  type Review,
  type InsertReview,
  type Achievement,
  type InsertAchievement,
  type UserProgress,
  type InsertUserProgress,
  type CourseWithProgress,
  type UserStats,
  type LearningAnalytics
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<User>): Promise<User | undefined>;
  
  // Courses
  getCourses(): Promise<Course[]>;
  getCourse(id: string): Promise<Course | undefined>;
  createCourse(course: InsertCourse): Promise<Course>;
  searchCourses(query: string, category?: string): Promise<Course[]>;
  getRecommendedCourses(userId: string): Promise<CourseWithProgress[]>;
  
  // Enrollments
  getEnrollment(userId: string, courseId: string): Promise<Enrollment | undefined>;
  createEnrollment(enrollment: InsertEnrollment): Promise<Enrollment>;
  updateEnrollment(id: string, enrollment: Partial<Enrollment>): Promise<Enrollment | undefined>;
  getUserEnrollments(userId: string): Promise<Enrollment[]>;
  
  // Reviews
  getReviews(): Promise<Review[]>;
  getCourseReviews(courseId: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  
  // Achievements
  getUserAchievements(userId: string): Promise<Achievement[]>;
  createAchievement(achievement: InsertAchievement): Promise<Achievement>;
  
  // Analytics
  getUserStats(userId: string): Promise<UserStats>;
  getUserProgress(userId: string): Promise<UserProgress[]>;
  getLearningAnalytics(userId: string): Promise<LearningAnalytics>;
  addUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private courses: Map<string, Course>;
  private enrollments: Map<string, Enrollment>;
  private reviews: Map<string, Review>;
  private achievements: Map<string, Achievement>;
  private userProgress: Map<string, UserProgress>;

  constructor() {
    this.users = new Map();
    this.courses = new Map();
    this.enrollments = new Map();
    this.reviews = new Map();
    this.achievements = new Map();
    this.userProgress = new Map();
    
    this.initializeData();
  }

  private initializeData() {
    // Create default user
    const defaultUser: User = {
      id: "user-1",
      username: "john_doe",
      email: "john@example.com",
      firstName: "John",
      lastName: "Doe",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      preferences: {
        categories: ["Web Development", "Data Science"],
        difficulty: "intermediate",
        learningGoals: ["React Mastery", "Data Analysis"]
      },
      enrolledCourses: 12,
      completedCourses: 8,
      learningHours: 147,
      currentStreak: 23,
      createdAt: new Date(),
    };
    this.users.set(defaultUser.id, defaultUser);

    // Create sample courses
    const courses: Course[] = [
      {
        id: "course-1",
        title: "Advanced React Development",
        description: "Master React hooks, context, and advanced patterns. Build production-ready applications.",
        instructor: "John Martinez",
        instructorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&h=50",
        category: "Frontend",
        difficulty: "Advanced",
        duration: 720, // 12 hours
        thumbnail: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: 4.9,
        reviewCount: 2100,
        price: 99.99,
        tags: ["React", "JavaScript", "Frontend", "Hooks"],
        lessons: [
          { id: "lesson-1", title: "Introduction to Advanced React", duration: 15 },
          { id: "lesson-2", title: "React Hooks Deep Dive", duration: 45 },
          { id: "lesson-3", title: "Context API and State Management", duration: 35 },
          { id: "lesson-4", title: "Performance Optimization", duration: 40 },
          { id: "lesson-5", title: "Testing React Applications", duration: 30 }
        ],
        createdAt: new Date(),
      },
      {
        id: "course-2",
        title: "Python Data Science Masterclass",
        description: "Learn pandas, NumPy, and machine learning. From beginner to advanced data analysis.",
        instructor: "Dr. Sarah Chen",
        instructorAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&h=50",
        category: "Data Science",
        difficulty: "Intermediate",
        duration: 1080, // 18 hours
        thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: 4.8,
        reviewCount: 1500,
        price: 129.99,
        tags: ["Python", "Data Science", "Machine Learning", "Pandas"],
        lessons: [
          { id: "lesson-6", title: "Python Fundamentals for Data Science", duration: 60 },
          { id: "lesson-7", title: "NumPy and Pandas Mastery", duration: 90 },
          { id: "lesson-8", title: "Data Visualization", duration: 75 },
          { id: "lesson-9", title: "Machine Learning Basics", duration: 120 },
          { id: "lesson-10", title: "Advanced ML Algorithms", duration: 105 }
        ],
        createdAt: new Date(),
      },
      {
        id: "course-3",
        title: "Complete UI/UX Design",
        description: "Design thinking, wireframing, prototyping, and user testing. Complete design workflow.",
        instructor: "Emma Thompson",
        instructorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&h=50",
        category: "Design",
        difficulty: "Beginner",
        duration: 900, // 15 hours
        thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: 4.7,
        reviewCount: 892,
        price: 79.99,
        tags: ["UI/UX", "Design", "Figma", "Prototyping"],
        lessons: [
          { id: "lesson-11", title: "Design Thinking Fundamentals", duration: 45 },
          { id: "lesson-12", title: "User Research Methods", duration: 60 },
          { id: "lesson-13", title: "Wireframing and Prototyping", duration: 75 },
          { id: "lesson-14", title: "Visual Design Principles", duration: 90 },
          { id: "lesson-15", title: "User Testing and Iteration", duration: 50 }
        ],
        createdAt: new Date(),
      }
    ];

    courses.forEach(course => this.courses.set(course.id, course));

    // Create sample enrollments
    const enrollments: Enrollment[] = [
      {
        id: "enrollment-1",
        userId: "user-1",
        courseId: "course-1",
        progress: 65,
        completedLessons: ["lesson-1", "lesson-2"],
        currentLessonId: "lesson-3",
        timeSpent: 512, // 8h 32m
        lastAccessed: new Date(),
        completed: false,
        enrolledAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
      },
      {
        id: "enrollment-2",
        userId: "user-1",
        courseId: "course-3",
        progress: 30,
        completedLessons: ["lesson-11"],
        currentLessonId: "lesson-12",
        timeSpent: 180, // 3h
        lastAccessed: new Date(),
        completed: false,
        enrolledAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000), // 15 days ago
      }
    ];

    enrollments.forEach(enrollment => this.enrollments.set(enrollment.id, enrollment));

    // Create sample reviews
    const reviews: Review[] = [
      {
        id: "review-1",
        userId: "user-1",
        courseId: "course-1",
        rating: 5,
        comment: "Excellent React course! The instructor explains complex concepts clearly and the hands-on projects really helped me understand hooks better.",
        helpful: 24,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      },
      {
        id: "review-2",
        userId: "user-1",
        courseId: "course-2",
        rating: 4,
        comment: "Great content and pacing. The data science track helped me transition into my new role as a data analyst. Highly recommend!",
        helpful: 18,
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
      }
    ];

    reviews.forEach(review => this.reviews.set(review.id, review));

    // Create sample achievements
    const achievements: Achievement[] = [
      {
        id: "achievement-1",
        userId: "user-1",
        type: "course_completed",
        title: "Course Completed",
        description: "Advanced React Development",
        icon: "fas fa-trophy",
        earnedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      },
      {
        id: "achievement-2",
        userId: "user-1",
        type: "streak",
        title: "Learning Streak",
        description: "23 days in a row!",
        icon: "fas fa-fire",
        earnedAt: new Date(),
      }
    ];

    achievements.forEach(achievement => this.achievements.set(achievement.id, achievement));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      avatar: insertUser.avatar || null,
      preferences: insertUser.preferences || null,
      enrolledCourses: 0,
      completedCourses: 0,
      learningHours: 0,
      currentStreak: 0,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updateData: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updateData };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getCourses(): Promise<Course[]> {
    return Array.from(this.courses.values());
  }

  async getCourse(id: string): Promise<Course | undefined> {
    return this.courses.get(id);
  }

  async createCourse(insertCourse: InsertCourse): Promise<Course> {
    const id = randomUUID();
    const course: Course = { 
      ...insertCourse, 
      id,
      instructorAvatar: insertCourse.instructorAvatar || null,
      price: insertCourse.price || null,
      rating: 0,
      reviewCount: 0,
      createdAt: new Date()
    };
    this.courses.set(id, course);
    return course;
  }

  async searchCourses(query: string, category?: string): Promise<Course[]> {
    const courses = Array.from(this.courses.values());
    return courses.filter(course => {
      const matchesQuery = query === "" || 
        course.title.toLowerCase().includes(query.toLowerCase()) ||
        course.description.toLowerCase().includes(query.toLowerCase()) ||
        course.instructor.toLowerCase().includes(query.toLowerCase()) ||
        (course.tags || []).some(tag => tag.toLowerCase().includes(query.toLowerCase()));
      
      const matchesCategory = !category || course.category === category;
      
      return matchesQuery && matchesCategory;
    });
  }

  async getRecommendedCourses(userId: string): Promise<CourseWithProgress[]> {
    const user = await this.getUser(userId);
    const userEnrollments = await this.getUserEnrollments(userId);
    const enrolledCourseIds = userEnrollments.map(e => e.courseId);
    
    const courses = Array.from(this.courses.values());
    
    // Simple recommendation algorithm: recommend courses in user's preferred categories
    const recommended = courses
      .filter(course => !enrolledCourseIds.includes(course.id))
      .filter(course => {
        if (!user?.preferences?.categories?.length) return true;
        return user.preferences.categories.includes(course.category);
      })
      .slice(0, 6);

    return recommended.map(course => ({
      ...course,
      progress: 0
    }));
  }

  async getEnrollment(userId: string, courseId: string): Promise<Enrollment | undefined> {
    return Array.from(this.enrollments.values())
      .find(e => e.userId === userId && e.courseId === courseId);
  }

  async createEnrollment(insertEnrollment: InsertEnrollment): Promise<Enrollment> {
    const id = randomUUID();
    const enrollment: Enrollment = { 
      ...insertEnrollment, 
      id,
      progress: 0,
      completedLessons: [],
      currentLessonId: null,
      timeSpent: 0,
      lastAccessed: new Date(),
      completed: false,
      enrolledAt: new Date()
    };
    this.enrollments.set(id, enrollment);
    return enrollment;
  }

  async updateEnrollment(id: string, updateData: Partial<Enrollment>): Promise<Enrollment | undefined> {
    const enrollment = this.enrollments.get(id);
    if (!enrollment) return undefined;
    
    const updatedEnrollment = { ...enrollment, ...updateData, lastAccessed: new Date() };
    this.enrollments.set(id, updatedEnrollment);
    return updatedEnrollment;
  }

  async getUserEnrollments(userId: string): Promise<Enrollment[]> {
    return Array.from(this.enrollments.values())
      .filter(e => e.userId === userId);
  }

  async getReviews(): Promise<Review[]> {
    return Array.from(this.reviews.values())
      .sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
  }

  async getCourseReviews(courseId: string): Promise<Review[]> {
    return Array.from(this.reviews.values())
      .filter(r => r.courseId === courseId)
      .sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const id = randomUUID();
    const review: Review = { 
      ...insertReview, 
      id,
      helpful: 0,
      comment: insertReview.comment || null,
      createdAt: new Date()
    };
    this.reviews.set(id, review);
    return review;
  }

  async getUserAchievements(userId: string): Promise<Achievement[]> {
    return Array.from(this.achievements.values())
      .filter(a => a.userId === userId)
      .sort((a, b) => (b.earnedAt?.getTime() || 0) - (a.earnedAt?.getTime() || 0));
  }

  async createAchievement(insertAchievement: InsertAchievement): Promise<Achievement> {
    const id = randomUUID();
    const achievement: Achievement = { 
      ...insertAchievement, 
      id,
      earnedAt: new Date()
    };
    this.achievements.set(id, achievement);
    return achievement;
  }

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
    return Array.from(this.userProgress.values())
      .filter(p => p.userId === userId)
      .sort((a, b) => a.date.getTime() - b.date.getTime());
  }

  async getLearningAnalytics(userId: string): Promise<LearningAnalytics> {
    // Mock weekly progress data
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
      weeklyGrowth: 15 // +15% from last week
    };
  }

  async addUserProgress(insertProgress: InsertUserProgress): Promise<UserProgress> {
    const id = randomUUID();
    const progress: UserProgress = { 
      ...insertProgress, 
      id,
      minutesLearned: insertProgress.minutesLearned || 0,
      lessonsCompleted: insertProgress.lessonsCompleted || 0,
      coursesStarted: insertProgress.coursesStarted || 0,
      coursesCompleted: insertProgress.coursesCompleted || 0
    };
    this.userProgress.set(id, progress);
    return progress;
  }
}

export const storage = new MemStorage();
