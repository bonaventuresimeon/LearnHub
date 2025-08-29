import { useQuery } from "@tanstack/react-query";
import { Users, MessageCircle, HelpCircle, Trophy, Flame, Star } from "lucide-react";
import Navigation from "@/components/navigation";
import ProgressChart from "@/components/progress-chart";
import { LearningAnalytics, Achievement, Review, User } from "@shared/schema";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  // Fetch learning analytics
  const { data: analytics } = useQuery<LearningAnalytics>({
    queryKey: ["/api/users/user-1/analytics"],
  });

  // Fetch achievements
  const { data: achievements = [] } = useQuery<Achievement[]>({
    queryKey: ["/api/users/user-1/achievements"],
  });

  // Fetch recent reviews
  const { data: reviews = [] } = useQuery<Review[]>({
    queryKey: ["/api/reviews"],
  });

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return "Today";
    if (diffInDays === 1) return "1 day ago";
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} week${Math.floor(diffInDays / 7) !== 1 ? 's' : ''} ago`;
    return `${Math.floor(diffInDays / 30)} month${Math.floor(diffInDays / 30) !== 1 ? 's' : ''} ago`;
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star 
        key={index} 
        className={`h-3 w-3 ${index < rating ? 'text-yellow-500 fill-current' : 'text-muted-foreground'}`} 
      />
    ));
  };

  // Mock user data for reviews
  const mockUsers: Record<string, { name: string; avatar: string }> = {
    "user-1": {
      name: "Alex Johnson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&h=50"
    }
  };

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navigation />
      
      <div className="pt-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fadeIn">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Learning Dashboard
          </h1>
          <p className="text-xl text-muted-foreground">
            Track your progress and analyze your learning journey
          </p>
        </div>

        {/* Learning Analytics Dashboard */}
        {analytics && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8">Your Learning Analytics</h2>
            <ProgressChart
              weeklyData={analytics.weeklyProgress}
              skillsData={analytics.skillsProgress}
              averagePerDay={analytics.averagePerDay}
              weeklyGrowth={analytics.weeklyGrowth}
            />
          </section>
        )}

        {/* Course Reviews & Community */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Community & Reviews</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Reviews */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl p-6 border border-border">
                <h3 className="text-xl font-semibold mb-6 text-card-foreground">Recent Reviews</h3>
                
                {reviews.length === 0 ? (
                  <div className="text-center py-8" data-testid="no-reviews-message">
                    <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No reviews yet</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {reviews.slice(0, 3).map((review) => {
                      const user = mockUsers[review.userId] || { name: "Unknown User", avatar: "" };
                      return (
                        <div 
                          key={review.id}
                          className="review-item border-b border-border pb-6 last:border-b-0 last:pb-0"
                          data-testid={`review-${review.id}`}
                        >
                          <div className="flex items-start gap-4">
                            <img 
                              src={user.avatar} 
                              alt={`${user.name} avatar`} 
                              className="w-10 h-10 rounded-full"
                              data-testid={`img-review-avatar-${review.id}`}
                            />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="font-medium text-card-foreground" data-testid={`text-review-author-${review.id}`}>
                                  {user.name}
                                </span>
                                <div className="flex items-center">
                                  {renderStars(review.rating)}
                                </div>
                                <span className="text-sm text-muted-foreground" data-testid={`text-review-date-${review.id}`}>
                                  {formatTimeAgo(review.createdAt || new Date())}
                                </span>
                              </div>
                              <p className="text-muted-foreground text-sm mb-2" data-testid={`text-review-comment-${review.id}`}>
                                {review.comment}
                              </p>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <button className="hover:text-primary transition-colors" data-testid={`button-like-review-${review.id}`}>
                                  👍 {review.helpful}
                                </button>
                                <button className="hover:text-primary transition-colors" data-testid={`button-reply-review-${review.id}`}>
                                  💬 Reply
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                
                <Button 
                  className="btn-3d w-full mt-6 bg-muted text-muted-foreground py-3 rounded-xl font-medium hover:bg-muted/80 transition-all duration-200"
                  data-testid="button-view-all-reviews"
                >
                  View All Reviews
                </Button>
              </div>
            </div>
            
            {/* Community Stats & Achievements */}
            <div className="space-y-6">
              <div className="bg-card rounded-2xl p-6 border border-border">
                <h3 className="text-lg font-semibold mb-4 text-card-foreground">Community</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">Active Learners</span>
                    </div>
                    <span className="font-medium text-card-foreground" data-testid="text-active-learners">47.2k</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MessageCircle className="h-4 w-4 text-secondary" />
                      <span className="text-sm text-muted-foreground">Discussions</span>
                    </div>
                    <span className="font-medium text-card-foreground" data-testid="text-discussions">1.8k</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <HelpCircle className="h-4 w-4 text-accent" />
                      <span className="text-sm text-muted-foreground">Q&A Answered</span>
                    </div>
                    <span className="font-medium text-card-foreground" data-testid="text-qa-answered">95%</span>
                  </div>
                </div>
                
                <Button 
                  className="btn-3d w-full mt-6 bg-gradient-to-r from-primary to-secondary text-primary-foreground py-3 rounded-xl font-medium"
                  data-testid="button-join-discussion"
                >
                  Join Discussion
                </Button>
              </div>
              
              {/* Achievements */}
              <div className="bg-card rounded-2xl p-6 border border-border">
                <h3 className="text-lg font-semibold mb-4 text-card-foreground">Recent Achievements</h3>
                
                {achievements.length === 0 ? (
                  <div className="text-center py-4" data-testid="no-achievements-message">
                    <Trophy className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">No achievements yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {achievements.slice(0, 2).map((achievement) => (
                      <div 
                        key={achievement.id}
                        className={`achievement-item flex items-center gap-3 p-3 rounded-lg border ${
                          achievement.type === 'course_completed' 
                            ? 'bg-yellow-50 border-yellow-200' 
                            : 'bg-blue-50 border-blue-200'
                        }`}
                        data-testid={`achievement-${achievement.id}`}
                      >
                        <div className={`achievement-badge w-10 h-10 rounded-full flex items-center justify-center ${
                          achievement.type === 'course_completed'
                            ? 'bg-gradient-to-r from-yellow-400 to-yellow-600'
                            : 'bg-gradient-to-r from-blue-400 to-blue-600'
                        }`}>
                          {achievement.type === 'course_completed' ? (
                            <Trophy className="text-white h-4 w-4" />
                          ) : (
                            <Flame className="text-white h-4 w-4" />
                          )}
                        </div>
                        <div>
                          <div className={`text-sm font-medium ${
                            achievement.type === 'course_completed' ? 'text-yellow-800' : 'text-blue-800'
                          }`} data-testid={`text-achievement-title-${achievement.id}`}>
                            {achievement.title}
                          </div>
                          <div className={`text-xs ${
                            achievement.type === 'course_completed' ? 'text-yellow-600' : 'text-blue-600'
                          }`} data-testid={`text-achievement-description-${achievement.id}`}>
                            {achievement.description}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
