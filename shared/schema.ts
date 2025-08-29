import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb, boolean, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  avatar: text("avatar"),
  preferences: jsonb("preferences").$type<{
    categories: string[];
    difficulty: string;
    learningGoals: string[];
  }>().default(sql`'{}'::jsonb`),
  enrolledCourses: integer("enrolled_courses").default(0),
  completedCourses: integer("completed_courses").default(0),
  learningHours: integer("learning_hours").default(0),
  currentStreak: integer("current_streak").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const courses = pgTable("courses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  instructor: text("instructor").notNull(),
  instructorAvatar: text("instructor_avatar"),
  category: text("category").notNull(),
  difficulty: text("difficulty").notNull(),
  duration: integer("duration").notNull(), // in minutes
  thumbnail: text("thumbnail").notNull(),
  rating: real("rating").default(0),
  reviewCount: integer("review_count").default(0),
  price: real("price").default(0),
  tags: jsonb("tags").$type<string[]>().default([]),
  lessons: jsonb("lessons").$type<{
    id: string;
    title: string;
    duration: number;
    videoUrl?: string;
    completed?: boolean;
  }[]>().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const enrollments = pgTable("enrollments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  courseId: varchar("course_id").notNull(),
  progress: real("progress").default(0),
  completedLessons: jsonb("completed_lessons").$type<string[]>().default([]),
  currentLessonId: varchar("current_lesson_id"),
  timeSpent: integer("time_spent").default(0), // in minutes
  lastAccessed: timestamp("last_accessed").defaultNow(),
  completed: boolean("completed").default(false),
  enrolledAt: timestamp("enrolled_at").defaultNow(),
});

export const reviews = pgTable("reviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  courseId: varchar("course_id").notNull(),
  rating: integer("rating").notNull(),
  comment: text("comment"),
  helpful: integer("helpful").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const achievements = pgTable("achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  type: text("type").notNull(), // 'course_completed', 'streak', 'skill_mastery'
  title: text("title").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  earnedAt: timestamp("earned_at").defaultNow(),
});

export const userProgress = pgTable("user_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  date: timestamp("date").notNull(),
  minutesLearned: integer("minutes_learned").default(0),
  lessonsCompleted: integer("lessons_completed").default(0),
  coursesStarted: integer("courses_started").default(0),
  coursesCompleted: integer("courses_completed").default(0),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertCourseSchema = createInsertSchema(courses).omit({
  id: true,
  createdAt: true,
});

export const insertEnrollmentSchema = createInsertSchema(enrollments).omit({
  id: true,
  enrolledAt: true,
  lastAccessed: true,
});

export const insertReviewSchema = createInsertSchema(reviews).omit({
  id: true,
  createdAt: true,
});

export const insertAchievementSchema = createInsertSchema(achievements).omit({
  id: true,
  earnedAt: true,
});

export const insertUserProgressSchema = createInsertSchema(userProgress).omit({
  id: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Course = typeof courses.$inferSelect;
export type InsertCourse = z.infer<typeof insertCourseSchema>;
export type Enrollment = typeof enrollments.$inferSelect;
export type InsertEnrollment = z.infer<typeof insertEnrollmentSchema>;
export type Review = typeof reviews.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;
export type Achievement = typeof achievements.$inferSelect;
export type InsertAchievement = z.infer<typeof insertAchievementSchema>;
export type UserProgress = typeof userProgress.$inferSelect;
export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;

// Additional types for frontend
export type CourseWithProgress = Course & {
  progress?: number;
  enrollment?: Enrollment;
};

export type UserStats = {
  enrolledCourses: number;
  completedCourses: number;
  learningHours: number;
  currentStreak: number;
};

export type LearningAnalytics = {
  weeklyProgress: { day: string; minutes: number }[];
  skillsProgress: { skill: string; progress: number; color: string }[];
  totalTimeThisWeek: number;
  averagePerDay: number;
  weeklyGrowth: number;
};
