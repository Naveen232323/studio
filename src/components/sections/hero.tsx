'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Sparkles, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AiRefinementDialog from '@/components/ai-refinement-dialog';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function HeroSection() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile-headshot');
  const initialBio = "I am a passionate and creative Full Stack Developer with a knack for building beautiful, functional, and user-centric web applications. With expertise in modern technologies like React, Next.js, and Node.js, I thrive on turning complex problems into elegant solutions.";
  const [bio, setBio] = useState(initialBio);
  const [isAiDialogOpen, setIsAiDialogOpen] = useState(false);

  return (
    <section id="home" className="relative py-20 md:py-32">
       <div aria-hidden="true" className="absolute inset-0 -z-10 bg-primary/5"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Hi, I&apos;m Alex Doe
            </h1>
            <p className="mt-6 text-lg leading-8 text-foreground/80 relative">
              {bio}
              <Button
                variant="ghost"
                size="icon"
                className="absolute -top-2 -right-2 h-7 w-7 text-accent hover:text-accent/90"
                onClick={() => setIsAiDialogOpen(true)}
              >
                <Sparkles className="h-4 w-4" />
                <span className="sr-only">Refine with AI</span>
              </Button>
            </p>
            <div className="mt-10 flex items-center gap-x-4">
              <Button asChild size="lg">
                <Link href="#contact">Get in Touch</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="/resume.pdf" download>
                  <Download className="mr-2" />
                  Download CV
                </a>
              </Button>
            </div>
          </div>
          <div className="order-1 flex justify-center lg:order-2">
            {profileImage && (
              <div className="relative">
                <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-primary to-accent opacity-20 blur-2xl"></div>
                 <Image
                    src={profileImage.imageUrl}
                    alt={profileImage.description}
                    data-ai-hint={profileImage.imageHint}
                    width={400}
                    height={400}
                    className="relative aspect-square rounded-full object-cover shadow-2xl ring-4 ring-offset-4 ring-offset-background ring-primary/20"
                    priority
                 />
              </div>
            )}
          </div>
        </div>
      </div>
      <AiRefinementDialog
        isOpen={isAiDialogOpen}
        setIsOpen={setIsAiDialogOpen}
        originalContent={bio}
        onRefine={(newContent) => setBio(newContent)}
      />
    </section>
  );
}
