import type { LucideIcon } from "lucide-react";
type CardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const ServiceCard = ({ icon: Icon, title, description }: CardProps) => {
  return (
    <div className="relative group flex flex-col rounded-4xl border p-8 gap-4 glass overflow-hidden hover:-translate-y-2 transition-all duration-500 elevate-soft hover:bg-glow-blue">
      {/* <span className="absolute rounded-full bg-glow-blue opacity-0 group-hover:opacity-75  h-50 w-50 blur-2xl transition-all duration-500 bottom-39 left-65"/> */}
      <div className="h-12 w-12 border rounded-full bg-glow-blue flex items-center justify-center">
        <Icon className="h-6 w-6" />
      </div>

      <h2 className="text-2xl font-semibold text-foreground mt-4">{title}</h2>
      <p className="text-[15px] leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;
