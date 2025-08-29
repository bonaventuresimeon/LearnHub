import { Link, useLocation } from "wouter";
import { Bell, GraduationCap } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();

  return (
    <nav 
      className="floating-nav fixed top-4 left-1/2 transform -translate-x-1/2 z-50 px-8 py-4 rounded-full shadow-2xl"
      data-testid="navigation"
    >
      <div className="flex items-center space-x-8">
        <Link href="/" data-testid="link-home">
          <div className="flex items-center space-x-2 cursor-pointer">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
              <GraduationCap className="text-white h-4 w-4" />
            </div>
            <span className="font-bold text-lg bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              LearnHub
            </span>
          </div>
        </Link>
        
        <div className="hidden md:flex items-center space-x-6">
          <Link 
            href="/" 
            className={`transition-colors duration-200 ${
              location === "/" ? "text-primary" : "text-muted-foreground hover:text-primary"
            }`}
            data-testid="link-courses"
          >
            Courses
          </Link>
          <Link 
            href="/dashboard" 
            className={`transition-colors duration-200 ${
              location === "/dashboard" ? "text-primary" : "text-muted-foreground hover:text-primary"
            }`}
            data-testid="link-dashboard"
          >
            Dashboard
          </Link>
          <a 
            href="#community" 
            className="text-muted-foreground hover:text-primary transition-colors duration-200"
            data-testid="link-community"
          >
            Community
          </a>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Bell 
              className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" 
              data-testid="button-notifications"
            />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full animate-pulse"></div>
          </div>
          
          <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-primary/20" data-testid="img-avatar">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
              alt="User avatar" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
