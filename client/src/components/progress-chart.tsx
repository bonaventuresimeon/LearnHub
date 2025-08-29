interface ProgressChartProps {
  weeklyData: { day: string; minutes: number }[];
  skillsData: { skill: string; progress: number; color: string }[];
  averagePerDay: number;
  weeklyGrowth: number;
}

export default function ProgressChart({ 
  weeklyData, 
  skillsData, 
  averagePerDay, 
  weeklyGrowth 
}: ProgressChartProps) {
  const maxMinutes = Math.max(...weeklyData.map(d => d.minutes));

  const getSkillColor = (color: string) => {
    const colors = {
      primary: "from-primary to-secondary",
      accent: "from-accent to-primary", 
      secondary: "from-secondary to-primary",
      yellow: "from-yellow-400 to-orange-500"
    };
    return colors[color as keyof typeof colors] || "from-primary to-secondary";
  };

  const getSkillTextColor = (color: string) => {
    const colors = {
      primary: "text-primary",
      accent: "text-accent",
      secondary: "text-secondary", 
      yellow: "text-yellow-600"
    };
    return colors[color as keyof typeof colors] || "text-primary";
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Weekly Progress Chart */}
      <div className="bg-card rounded-2xl p-6 border border-border animate-fadeIn" data-testid="chart-weekly-progress">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-card-foreground">Weekly Progress</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span>This Week</span>
          </div>
        </div>
        
        <div className="h-48 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent rounded-lg"></div>
          <div className="h-full flex items-end justify-between px-4">
            {weeklyData.map((data, index) => (
              <div key={data.day} className="flex flex-col items-center gap-2">
                <div 
                  className="w-8 bg-primary rounded-t-lg transition-all duration-500 hover:bg-primary/80"
                  style={{ 
                    height: `${(data.minutes / maxMinutes) * 100}%`,
                    minHeight: data.minutes > 0 ? '20%' : '8%'
                  }}
                  data-testid={`bar-${data.day.toLowerCase()}`}
                ></div>
                <span className="text-xs text-muted-foreground">{data.day}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-4 text-sm">
          <span className="text-muted-foreground" data-testid="text-average">
            Average: {averagePerDay} hours/day
          </span>
          <span className="text-accent font-medium" data-testid="text-growth">
            +{weeklyGrowth}% from last week
          </span>
        </div>
      </div>
      
      {/* Skills Breakdown */}
      <div className="bg-card rounded-2xl p-6 border border-border animate-fadeIn" data-testid="chart-skills-progress">
        <h3 className="text-xl font-semibold mb-6 text-card-foreground">Skills Progress</h3>
        
        <div className="space-y-4">
          {skillsData.map((skill, index) => (
            <div key={skill.skill} className="skill-item" data-testid={`skill-${skill.skill.toLowerCase().replace(/\s+/g, '-')}`}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-card-foreground">
                  {skill.skill}
                </span>
                <span className={`text-sm font-medium ${getSkillTextColor(skill.color)}`}>
                  {skill.progress}%
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className={`bg-gradient-to-r ${getSkillColor(skill.color)} h-2 rounded-full animate-progress transition-all duration-500`}
                  style={{ 
                    width: `${skill.progress}%`,
                    animationDelay: `${index * 0.2}s`
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-accent/10 rounded-xl border border-accent/20">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <span className="text-white text-sm">💡</span>
            </div>
            <div>
              <div className="text-sm font-medium text-accent">Skill Recommendation</div>
              <div className="text-xs text-muted-foreground">
                Focus on JavaScript fundamentals to boost your React skills
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
