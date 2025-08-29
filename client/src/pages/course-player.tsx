import { useParams } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import VideoPlayer from "@/components/video-player";
import { Course, Enrollment } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function CoursePlayer() {
  const { courseId } = useParams<{ courseId: string }>();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch course data
  const { data: course, isLoading: courseLoading } = useQuery<Course>({
    queryKey: ["/api/courses", courseId],
    enabled: !!courseId,
  });

  // Fetch user enrollment for this course
  const { data: enrollments = [] } = useQuery<Enrollment[]>({
    queryKey: ["/api/users/user-1/enrollments"],
  });

  const enrollment = enrollments.find(e => e.courseId === courseId);

  // Update lesson progress mutation
  const updateProgressMutation = useMutation({
    mutationFn: async (data: { lessonId: string; progress: number }) => {
      if (!enrollment) return;
      
      const updatedEnrollment = {
        ...enrollment,
        completedLessons: [...(enrollment.completedLessons || []), data.lessonId],
        progress: data.progress,
        timeSpent: (enrollment.timeSpent || 0) + 30, // Add 30 minutes
      };

      return apiRequest("PATCH", `/api/enrollments/${enrollment.id}`, updatedEnrollment);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users/user-1/enrollments"] });
      toast({
        title: "Progress Updated",
        description: "Your lesson progress has been saved.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update progress. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleLessonComplete = (lessonId: string) => {
    if (!course || !enrollment) return;

    const completedCount = (enrollment.completedLessons || []).length + 1;
    const progress = Math.round((completedCount / (course.lessons || []).length) * 100);

    updateProgressMutation.mutate({ lessonId, progress });
  };

  if (courseLoading) {
    return (
      <div className="bg-background text-foreground min-h-screen">
        <Navigation />
        <div className="pt-24 px-6 max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading course content...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="bg-background text-foreground min-h-screen">
        <Navigation />
        <div className="pt-24 px-6 max-w-7xl mx-auto">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
            <p className="text-muted-foreground">The course you're looking for doesn't exist.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navigation />
      
      <div className="pt-24 px-6 max-w-7xl mx-auto">
        <VideoPlayer
          course={course}
          currentLessonId={enrollment?.currentLessonId || undefined}
          progress={enrollment?.progress || undefined}
          timeSpent={enrollment?.timeSpent || undefined}
          onLessonComplete={handleLessonComplete}
        />
      </div>
    </div>
  );
}
