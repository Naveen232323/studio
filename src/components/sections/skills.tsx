import { Code, Database, Cloud, Brush, Bot } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const skillCategories = [
  {
    title: 'Frontend',
    icon: <Code className="h-6 w-6 text-primary" />,
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'Vue / Nuxt.js', level: 85 },
      { name: 'Tailwind CSS', level: 98 },
      { name: 'TypeScript', level: 90 },
    ],
  },
  {
    title: 'Backend',
    icon: <Database className="h-6 w-6 text-primary" />,
    skills: [
      { name: 'Node.js / Express', level: 92 },
      { name: 'Python / Django', level: 80 },
      { name: 'SQL / PostgreSQL', level: 88 },
      { name: 'MongoDB', level: 85 },
    ],
  },
  {
    title: 'DevOps & Cloud',
    icon: <Cloud className="h-6 w-6 text-primary" />,
    skills: [
      { name: 'Docker', level: 85 },
      { name: 'CI/CD (GitHub Actions)', level: 80 },
      { name: 'Firebase', level: 90 },
      { name: 'AWS (EC2, S3)', level: 75 },
    ],
  },
  {
    title: 'Design & Other',
    icon: <Brush className="h-6 w-6 text-primary" />,
    skills: [
      { name: 'Figma', level: 90 },
      { name: 'UI/UX Principles', level: 85 },
      { name: 'Agile Methodologies', level: 95 },
      { name: 'GenAI Integration', level: 80, icon: <Bot className="h-4 w-4 mr-2" /> },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="bg-primary/5 py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Technical Skills</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg leading-8 text-muted-foreground">
            A summary of my technical expertise across the full development stack.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {skillCategories.map((category) => (
            <Card key={category.title}>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-3">
                  {category.icon}
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground/90 flex items-center">
                        {skill.icon}
                        {skill.name}
                      </span>
                      <span className="text-sm font-medium text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} aria-label={`${skill.name} proficiency`} />
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
