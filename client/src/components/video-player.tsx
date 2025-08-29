import { useState } from "react";
import { Play, Pause, Volume2, Settings, Maximize, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Course } from "@shared/schema";

interface VideoPlayerProps {
  course: Course;
  currentLessonId?: string;
  progress?: number;
  timeSpent?: number;
  onLessonComplete?: (lessonId: string) => void;
  onProgressUpdate?: (progress: number) => void;
}

export default function VideoPlayer({ 
  course, 
  currentLessonId, 
  progress = 0, 
  timeSpent = 0,
  onLessonComplete,
  onProgressUpdate 
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(754); // 12:34 in seconds
  const [duration] = useState(1458); // 24:18 in seconds

  const currentLesson = (course.lessons || []).find(l => l.id === currentLessonId) || (course.lessons || [])[0];
  const completedLessons = (course.lessons || []).filter(l => l.completed).length;
  const totalLessons = (course.lessons || []).length;
  const completionPercentage = Math.round((completedLessons / totalLessons) * 100);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const videoProgress = (currentTime / duration) * 100;

  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold mb-8">Continue Where You Left Off</h2>
      
      <div className="video-player p-8 animate-scaleIn" data-testid="video-player">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="relative bg-black rounded-xl overflow-hidden mb-6">
              <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative">
                <img 
                  src={course.thumbnail} 
                  alt={`${currentLesson.title} video`} 
                  className="w-full h-full object-cover opacity-80"
                  data-testid="img-video-thumbnail"
                />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="btn-3d w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300"
                    data-testid="button-play-pause"
                  >
                    {isPlaying ? (
                      <Pause className="text-white h-8 w-8" />
                    ) : (
                      <Play className="text-white h-8 w-8 ml-1" />
                    )}
                  </Button>
                </div>
                
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between text-white mb-2">
                    <span className="text-sm" data-testid="text-video-time">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                    <div className="flex items-center space-x-3">
                      <Volume2 className="h-5 w-5 cursor-pointer hover:text-primary transition-colors" data-testid="button-volume" />
                      <Settings className="h-5 w-5 cursor-pointer hover:text-primary transition-colors" data-testid="button-settings" />
                      <Maximize className="h-5 w-5 cursor-pointer hover:text-primary transition-colors" data-testid="button-fullscreen" />
                    </div>
                  </div>
                  <div className="w-full bg-gray-600 rounded-full h-1">
                    <div 
                      className="bg-primary h-1 rounded-full transition-all duration-300" 
                      style={{ width: `${videoProgress}%` }}
                      data-testid="progress-video"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-white">
              <h3 className="text-2xl font-bold mb-2" data-testid="text-lesson-title">
                {currentLesson.title}
              </h3>
              <p className="text-gray-300 mb-4" data-testid="text-lesson-description">
                Learn how to manage state and side effects in functional React components using modern hooks.
              </p>
              
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span data-testid="text-lesson-duration">{currentLesson.duration} minutes</span>
                <span>•</span>
                <span data-testid="text-lesson-level">Intermediate</span>
                <span>•</span>
                <span data-testid="text-lesson-views">15.2k views</span>
              </div>
            </div>
          </div>
          
          <div className="lg:w-80">
            <div className="bg-card rounded-xl p-6 border border-border">
              <h4 className="font-semibold mb-4 text-card-foreground">Course Progress</h4>
              
              {/* Circular Progress */}
              <div className="flex items-center justify-center mb-6">
                <div className="relative w-24 h-24">
                  <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                    <circle 
                      cx="50" 
                      cy="50" 
                      r="40" 
                      stroke="currentColor" 
                      strokeWidth="8" 
                      fill="transparent" 
                      className="text-muted"
                    />
                    <circle 
                      cx="50" 
                      cy="50" 
                      r="40" 
                      stroke="currentColor" 
                      strokeWidth="8" 
                      fill="transparent" 
                      className="text-primary progress-ring" 
                      strokeDasharray="251.2" 
                      strokeDashoffset={251.2 - (completionPercentage / 100) * 251.2}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl font-bold text-primary" data-testid="text-completion-percentage">
                      {completionPercentage}%
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Completed Lessons</span>
                  <span className="font-medium" data-testid="text-completed-lessons">
                    {completedLessons}/{totalLessons}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Time Spent</span>
                  <span className="font-medium" data-testid="text-time-spent">
                    {formatDuration(timeSpent)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Estimated Remaining</span>
                  <span className="font-medium" data-testid="text-time-remaining">
                    {formatDuration(course.duration - timeSpent)}
                  </span>
                </div>
              </div>
              
              <Button 
                onClick={() => onLessonComplete?.(currentLesson.id)}
                className="btn-3d w-full mt-6 bg-gradient-to-r from-accent to-primary text-accent-foreground py-3 rounded-xl font-medium"
                data-testid="button-mark-complete"
              >
                <Check className="h-4 w-4 mr-2" />
                Mark as Complete
              </Button>
            </div>
            
            {/* Course Playlist */}
            <div className="bg-card rounded-xl p-6 border border-border mt-6">
              <h4 className="font-semibold mb-4 text-card-foreground">Course Playlist</h4>
              
              <div className="space-y-3 max-h-60 overflow-y-auto" data-testid="playlist-lessons">
                {(course.lessons || []).map((lesson, index) => (
                  <div 
                    key={lesson.id}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors group ${
                      lesson.id === currentLessonId 
                        ? "bg-primary/10 border border-primary/20" 
                        : "hover:bg-muted"
                    }`}
                    data-testid={`lesson-item-${lesson.id}`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      lesson.completed 
                        ? "bg-accent" 
                        : lesson.id === currentLessonId 
                          ? "bg-primary" 
                          : "bg-muted"
                    }`}>
                      {lesson.completed ? (
                        <Check className="text-white h-3 w-3" />
                      ) : (
                        <Play className="text-white h-3 w-3" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-medium truncate ${
                        lesson.id === currentLessonId ? "text-primary" : "text-card-foreground"
                      }`}>
                        {lesson.title}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {lesson.duration} min
                      </div>
                    </div>
                    {lesson.id === currentLessonId && (
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
