import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const projects = [
  {
    id: 1,
    title: 'E-commerce Platform',
    description: 'A full-featured e-commerce site with a custom CMS, payment integration, and a responsive user interface.',
    image_id: 'project-1',
    tags: ['Next.js', 'Stripe', 'Tailwind CSS'],
    link: '#',
  },
  {
    id: 2,
    title: 'Mobile Banking App',
    description: 'A secure and intuitive mobile app for managing finances, with features like transfers, bill payments, and analytics.',
    image_id: 'project-2',
    tags: ['React Native', 'Firebase', 'Chart.js'],
    link: '#',
  },
  {
    id: 3,
    title: 'Data Analytics Dashboard',
    description: 'A comprehensive dashboard for visualizing complex datasets, offering interactive charts and real-time data updates.',
    image_id: 'project-3',
    tags: ['React', 'D3.js', 'Node.js'],
    link: '#',
  },
  {
    id: 4,
    title: 'Corporate Website Redesign',
    description: 'Complete overhaul of a corporate website to improve user experience, performance, and brand identity.',
    image_id: 'project-4',
    tags: ['Gatsby', 'Contentful', 'GraphQL'],
    link: '#',
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">My Work & Projects</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg leading-8 text-muted-foreground">
            A selection of projects that showcase my passion for creating meaningful digital experiences.
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {projects.map((project) => {
            const projectImage = PlaceHolderImages.find(p => p.id === project.image_id);
            return (
              <Card key={project.id} className="group overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
                <Link href={project.link} className="block">
                  <div className="overflow-hidden">
                    {projectImage && (
                      <Image
                        src={projectImage.imageUrl}
                        alt={projectImage.description}
                        data-ai-hint={projectImage.imageHint}
                        width={600}
                        height={400}
                        className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                      />
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle className="font-headline flex items-center justify-between">
                      {project.title}
                      <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 ease-in-out group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(tag => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </CardFooter>
                </Link>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
