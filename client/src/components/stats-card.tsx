import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  icon: LucideIcon;
  value: number | string;
  label: string;
  delay?: number;
  color?: string;
}

export default function StatsCard({ 
  icon: Icon, 
  value, 
  label, 
  delay = 0,
  color = "primary" 
}: StatsCardProps) {
  const colorClasses = {
    primary: "from-primary to-primary/80 text-primary",
    accent: "from-accent to-accent/80 text-accent",
    secondary: "from-secondary to-secondary/80 text-secondary",
    yellow: "from-yellow-500 to-orange-500 text-yellow-600"
  };

  return (
    <div 
      className="stats-card rounded-2xl p-6 text-center animate-scaleIn"
      style={{ animationDelay: `${delay}s` }}
      data-testid={`stats-card-${label.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className={`w-12 h-12 bg-gradient-to-r ${colorClasses[color as keyof typeof colorClasses].split(' ').slice(0, 2).join(' ')} rounded-full flex items-center justify-center mx-auto mb-3`}>
        <Icon className="text-white h-5 w-5" />
      </div>
      <div className={`text-3xl font-bold mb-1 ${colorClasses[color as keyof typeof colorClasses].split(' ').slice(2).join(' ')}`} data-testid={`text-${label.toLowerCase().replace(/\s+/g, '-')}-value`}>
        {value}
      </div>
      <div className="text-sm text-muted-foreground" data-testid={`text-${label.toLowerCase().replace(/\s+/g, '-')}-label`}>
        {label}
      </div>
    </div>
  );
}
