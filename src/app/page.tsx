"use client";

import * as React from "react";
import Image from "next/image";
import { PhotoCard } from "@/components/photo-card";
import { CaptionGenerator } from "@/components/caption-generator";
import { AnimatedSection } from "@/components/animated-section";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const photos = [
  {
    id: 1,
    src: "/1.jpeg",
    alt: "",
    caption: "a mind of her own, her prowess.",
    "data-ai-hint": "couple sunset",
  },
  {
    id: 2,
    src: "/3.jpeg",
    alt: "",
    caption: "Finding joy in the simplest moments.",
    "data-ai-hint": "couple cafe",
  },
  {
    id: 3,
    src: "/file.jpg",
    alt: "",
    caption: "Under the cosmos, she found our universe within herself.",
    "data-ai-hint": "couple stars",
  },
  {
    id: 4,
    src: "/5.jpeg",
    alt: "",
    caption: "Life isn't about waiting for the storm to pass, but learning to dance in the rain.",
    "data-ai-hint": "couple rain",
  },
];

export default function Home() {
  const [fullScreenImage, setFullScreenImage] = React.useState<{ src: string, alt: string } | null>(null);

  const handleImageClick = (src: string, alt: string) => {
    setFullScreenImage({ src, alt });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-grow">
        <header className="relative h-[60svh] md:h-[80svh] flex items-center justify-center text-center text-white overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/4.jpeg"
              alt=""
              data-ai-hint="abstract texture"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
          <AnimatedSection className="z-10 p-4">
            <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground drop-shadow-lg">
              Hasjal 🌹
            </h1>
            <p className="font-body text-lg md:text-xl mt-4 max-w-2xl mx-auto text-primary-foreground/90 drop-shadow-md">
              A timeless gallery of moments that define a unique witch.
            </p>
          </AnimatedSection>
        </header>

        <section className="py-16 md:py-24 bg-background" id="gallery">
          <div className="container mx-auto px-4">
            <AnimatedSection className="text-center mb-12 md:mb-16">
              <h2 className="font-headline text-4xl md:text-5xl font-bold italic text-primary">
                story in stills
              </h2>
              <p className="font-body text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
                Each photograph is a chapter, a frozen moment in time that speaks
                volumes.
              </p>
            </AnimatedSection>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {photos.map((photo) => (
                <AnimatedSection key={photo.id}>
                  <PhotoCard
                    src={photo.src}
                    alt={photo.alt}
                    caption={photo.caption}
                    onImageClick={() => handleImageClick(photo.src, photo.alt)}
                    data-ai-hint={photo['data-ai-hint']}
                  />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </main>

      
      <Dialog open={!!fullScreenImage} onOpenChange={() => setFullScreenImage(null)}>
        <DialogContent className="max-w-5xl w-full p-2 bg-transparent border-0 shadow-none">
          {fullScreenImage && (
            <div className="relative aspect-video w-full">
              <Image 
                src={fullScreenImage.src} 
                alt={fullScreenImage.alt}
                fill
                className="object-contain rounded-lg shadow-2xl"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
