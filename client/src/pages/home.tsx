import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, Trophy, Clock, Flame, Plus } from "lucide-react";
import Navigation from "@/components/navigation";
import SearchBar from "@/components/search-bar";
import StatsCard from "@/components/stats-card";
import CourseCard from "@/components/course-card";
import { CourseWithProgress, UserStats } from "@shared/schema";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  // Fetch user stats (using default user for demo)
  const { data: userStats } = useQuery<UserStats>({
    queryKey: ["/api/users/user-1/stats"],
  });

  // Fetch recommended courses
  const { data: recommendedCourses = [] } = useQuery<CourseWithProgress[]>({
    queryKey: ["/api/courses/recommended/user-1"],
  });

  // Fetch filtered courses
  const { data: filteredCourses = [] } = useQuery<CourseWithProgress[]>({
    queryKey: ["/api/courses", { search: searchQuery, category: categoryFilter }],
    enabled: searchQuery.length > 0 || categoryFilter.length > 0,
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleCategoryFilter = (category: string) => {
    setCategoryFilter(category);
  };

  const coursesToShow = searchQuery || categoryFilter ? filteredCourses : recommendedCourses;

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navigation />
      
      <div className="pt-24 px-6 max-w-7xl mx-auto">
        {/* Hero Section with Search */}
        <div className="text-center mb-16 animate-fadeIn">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Learn Without Limits
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover personalized courses powered by AI recommendations. Transform your skills with our interactive learning platform.
          </p>
          
          <SearchBar onSearch={handleSearch} onCategoryFilter={handleCategoryFilter} />
        </div>

        {/* User Dashboard Stats */}
        {userStats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            <StatsCard
              icon={BookOpen}
              value={userStats.enrolledCourses}
              label="Enrolled Courses"
              delay={0.1}
              color="primary"
            />
            <StatsCard
              icon={Trophy}
              value={userStats.completedCourses}
              label="Completed"
              delay={0.2}
              color="accent"
            />
            <StatsCard
              icon={Clock}
              value={userStats.learningHours}
              label="Hours Learned"
              delay={0.3}
              color="secondary"
            />
            <StatsCard
              icon={Flame}
              value={userStats.currentStreak}
              label="Day Streak"
              delay={0.4}
              color="yellow"
            />
          </div>
        )}

        {/* Course Recommendations Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">
                {searchQuery || categoryFilter ? "Search Results" : "Recommended for You"}
              </h2>
              <p className="text-muted-foreground">
                {searchQuery || categoryFilter 
                  ? `Showing ${coursesToShow.length} course${coursesToShow.length !== 1 ? 's' : ''}`
                  : "Powered by our AI recommendation engine"
                }
              </p>
            </div>
            {!searchQuery && !categoryFilter && (
              <div className="achievement-badge w-16 h-16 rounded-full flex items-center justify-center">
                <span className="text-2xl">🤖</span>
              </div>
            )}
          </div>
          
          {coursesToShow.length === 0 ? (
            <div className="text-center py-12" data-testid="no-courses-message">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-xl font-semibold mb-2">No courses found</h3>
              <p className="text-muted-foreground">
                {searchQuery || categoryFilter 
                  ? "Try adjusting your search criteria"
                  : "Loading personalized recommendations..."
                }
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {coursesToShow.map((course, index) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  delay={index * 0.1}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-40">
        <Button className="btn-3d w-14 h-14 bg-gradient-to-r from-primary to-secondary rounded-full shadow-2xl flex items-center justify-center text-white hover:shadow-3xl transition-all duration-300 animate-float" data-testid="button-floating-action">
          <Plus className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}
