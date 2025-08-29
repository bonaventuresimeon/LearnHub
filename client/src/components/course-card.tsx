import { useState } from "react";
import { Heart, Bookmark, Share, Star, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CourseWithProgress } from "@shared/schema";
import { Link } from "wouter";

interface CourseCardProps {
  course: CourseWithProgress;
  delay?: number;
  onEnroll?: (courseId: string) => void;
}

export default function CourseCard({ course, delay = 0, onEnroll }: CourseCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    return `${hours} hour${hours !== 1 ? 's' : ''}`;
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      "Frontend": "from-primary to-secondary",
      "Data Science": "from-accent to-primary",
      "Design": "from-yellow-500 to-orange-500",
      "Backend": "from-secondary to-primary",
      "Mobile": "from-purple-500 to-pink-500"
    };
    return colors[category as keyof typeof colors] || "from-primary to-secondary";
  };

  const getProgressColor = (category: string) => {
    const colors = {
      "Frontend": "from-accent to-primary",
      "Data Science": "from-yellow-400 to-orange-500",
      "Design": "from-yellow-400 to-orange-500",
      "Backend": "from-secondary to-primary",
      "Mobile": "from-purple-400 to-pink-500"
    };
    return colors[category as keyof typeof colors] || "from-accent to-primary";
  };

  return (
    <div 
      className="course-card bg-card rounded-2xl overflow-hidden shadow-lg border border-border animate-fadeIn"
      style={{ animationDelay: `${delay}s` }}
      data-testid={`card-course-${course.id}`}
    >
      <div className="relative">
        <img 
          src={course.thumbnail} 
          alt={`${course.title} course`} 
          className="w-full h-48 object-cover"
          data-testid={`img-course-thumbnail-${course.id}`}
        />
        <div className="absolute top-4 left-4">
          <span className={`bg-gradient-to-r ${getCategoryColor(course.category)} text-white px-3 py-1 rounded-full text-sm font-medium`}>
            {course.progress && course.progress > 0 ? "Continue" : "New"}
          </span>
        </div>
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={() => setIsLiked(!isLiked)}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300"
            data-testid={`button-like-${course.id}`}
          >
            <Heart className={`h-4 w-4 text-white transition-colors ${isLiked ? 'fill-red-400 text-red-400' : ''}`} />
          </button>
          <button
            onClick={() => setIsBookmarked(!isBookmarked)}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300"
            data-testid={`button-bookmark-${course.id}`}
          >
            <Bookmark className={`h-4 w-4 text-white transition-colors ${isBookmarked ? 'fill-blue-400 text-blue-400' : ''}`} />
          </button>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="category-tag">{course.category}</span>
          <div className="flex items-center text-yellow-500">
            <Star className="h-3 w-3 fill-current" />
            <span className="ml-1 text-sm text-muted-foreground" data-testid={`text-rating-${course.id}`}>
              {course.rating} ({(course.reviewCount || 0).toLocaleString()})
            </span>
          </div>
        </div>
        
        <h3 className="text-xl font-semibold mb-2 text-card-foreground" data-testid={`text-course-title-${course.id}`}>
          {course.title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4" data-testid={`text-course-description-${course.id}`}>
          {course.description}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <img 
              src={course.instructorAvatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&h=50"} 
              alt={`${course.instructor} instructor`} 
              className="w-6 h-6 rounded-full"
              data-testid={`img-instructor-${course.id}`}
            />
            <span className="text-sm text-muted-foreground" data-testid={`text-instructor-${course.id}`}>
              {course.instructor}
            </span>
          </div>
          <span className="text-sm text-muted-foreground" data-testid={`text-duration-${course.id}`}>
            {formatDuration(course.duration)}
          </span>
        </div>
        
        {course.progress !== undefined && course.progress > 0 && (
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Progress</span>
              <span className="text-sm font-medium text-accent" data-testid={`text-progress-${course.id}`}>
                {course.progress}%
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className={`bg-gradient-to-r ${getProgressColor(course.category)} h-2 rounded-full animate-progress transition-all duration-300`} 
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>
          </div>
        )}
        
        <div className="flex gap-2">
          <Link href={`/course/${course.id}`} className="flex-1">
            <Button 
              className={`btn-3d w-full bg-gradient-to-r ${getCategoryColor(course.category)} text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-200`}
              data-testid={`button-continue-${course.id}`}
            >
              <Play className="h-4 w-4 mr-2" />
              {course.progress && course.progress > 0 ? "Continue Learning" : "Start Learning"}
            </Button>
          </Link>
          {onEnroll && (!course.progress || course.progress === 0) && (
            <Button
              onClick={() => onEnroll(course.id)}
              variant="outline"
              className="btn-3d px-4"
              data-testid={`button-enroll-${course.id}`}
            >
              <Bookmark className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
