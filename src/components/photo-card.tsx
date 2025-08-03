import Image from "next/image";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Maximize } from 'lucide-react';

interface PhotoCardProps {
  src: string;
  alt: string;
  caption: string;
  onImageClick: () => void;
  className?: string;
  "data-ai-hint"?: string;
}

export function PhotoCard({ src, alt, caption, onImageClick, className, ...props }: PhotoCardProps) {
  return (
    <Card 
      className={cn(
        "group relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:shadow-primary/20 hover:scale-105",
        className
      )}
      onClick={onImageClick}
      onKeyDown={(e) => e.key === 'Enter' && onImageClick()}
      tabIndex={0}
      role="button"
      aria-label={`View image: ${alt}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        data-ai-hint={props["data-ai-hint"]}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent transition-opacity duration-300" />
      <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
        <p className="font-body text-base lg:text-lg opacity-0 transition-all duration-300 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
          {caption}
        </p>
      </div>
      <div className="absolute top-4 right-4 p-2 bg-black/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white">
        <Maximize className="w-5 h-5" />
      </div>
    </Card>
  );
}
