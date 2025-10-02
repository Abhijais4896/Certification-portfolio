import { ExternalLink, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState } from "react";

export interface Certification {
  id: string;
  title: string;
  platform: string;
  date: string;
  description: string;
  pdfUrl: string;
  logoUrl: string;
}

interface CertificationCardProps {
  certification: Certification;
}

export const CertificationCard = ({ certification }: CertificationCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      className="group relative overflow-hidden transition-all duration-300 hover:shadow-[var(--shadow-card-hover)] bg-gradient-to-br from-card to-card/80"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        boxShadow: "var(--shadow-card)",
      }}
    >
      <div className="p-6">
        {/* Logo */}
        <div className="mb-4 flex items-center justify-between">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center overflow-hidden">
            <img
              src={certification.logoUrl}
              alt={`${certification.platform} logo`}
              className="w-12 h-12 object-contain"
            />
          </div>
          <span className="text-sm text-muted-foreground font-medium">
            {certification.date}
          </span>
        </div>

        {/* Content */}
        <div className="space-y-2 mb-4">
          <h3 className="text-xl font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {certification.title}
          </h3>
          <p className="text-sm font-medium text-primary">
            {certification.platform}
          </p>
        </div>

        {/* Description - shown on hover */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            isHovered ? "max-h-24 opacity-100 mb-4" : "max-h-0 opacity-0"
          }`}
        >
          <p className="text-sm text-muted-foreground line-clamp-3">
            {certification.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            variant="default"
            size="sm"
            className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
            onClick={() => window.open(certification.pdfUrl, "_blank")}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            View
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.open(certification.pdfUrl, "_blank")}
          >
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Gradient overlay on hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 transition-opacity duration-300 pointer-events-none ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      />
    </Card>
  );
};
