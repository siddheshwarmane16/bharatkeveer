import { Card, CardContent } from "./ui/card";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  iconColor?: string;
  iconBgColor?: string;
}

export function FeatureCard({ 
  icon: Icon, 
  title, 
  description, 
  iconColor = "text-[#3d5a3c]",
  iconBgColor = "bg-[#3d5a3c]/10" 
}: FeatureCardProps) {
  return (
    <Card className="border-2 hover:border-[#3d5a3c]/50 transition-all hover:shadow-lg h-full">
      <CardContent className="p-6 text-center">
        <div className={`inline-flex items-center justify-center w-14 h-14 ${iconBgColor} rounded-full mb-4`}>
          <Icon className={`h-7 w-7 ${iconColor}`} />
        </div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
