import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "Alex is a phenomenal developer. Their attention to detail and ability to tackle complex problems is second to none. The project was delivered on time and exceeded all our expectations.",
    name: 'Sarah Johnson',
    title: 'CEO at TechCorp',
    image_id: 'testimonial-1',
  },
  {
    quote: "Working with Alex was a pleasure. They are not only a skilled programmer but also a great communicator. I was always kept in the loop and the final product was simply outstanding.",
    name: 'Michael Chen',
    title: 'Project Manager at Innovate LLC',
    image_id: 'testimonial-2',
  },
  {
    quote: "I'm thoroughly impressed by the quality of work. Alex transformed our vision into a reality with a level of professionalism and creativity that is rare to find. Highly recommended!",
    name: 'Emily Rodriguez',
    title: 'Founder of Creative Solutions',
    image_id: 'testimonial-3',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">What Others Say</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg leading-8 text-muted-foreground">
            Testimonials from clients and colleagues I&apos;ve had the pleasure to work with.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="mx-auto mt-16 w-full max-w-xs sm:max-w-xl md:max-w-2xl lg:max-w-4xl"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
              const testimonialImage = PlaceHolderImages.find(p => p.id === testimonial.image_id);
              return (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="h-full">
                      <CardContent className="flex h-full flex-col items-center justify-center p-6 text-center">
                        <div className="flex mb-4">
                            {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-accent text-accent" />)}
                        </div>
                        <p className="italic text-muted-foreground flex-grow">&quot;{testimonial.quote}&quot;</p>
                        <div className="mt-6 flex items-center">
                          {testimonialImage && (
                             <Avatar className="h-12 w-12">
                                <AvatarImage src={testimonialImage.imageUrl} alt={testimonial.name} data-ai-hint={testimonialImage.imageHint} />
                                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                          )}
                          <div className="ml-4 text-left">
                            <p className="font-semibold">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
