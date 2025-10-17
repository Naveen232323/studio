'use client';

import { useState, useTransition, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { refineContent } from '@/ai/flows/ai-content-refinement';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Check, Copy, ArrowRight } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

interface AiRefinementDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  originalContent: string;
  onRefine: (newContent: string) => void;
}

export default function AiRefinementDialog({
  isOpen,
  setIsOpen,
  originalContent,
  onRefine,
}: AiRefinementDialogProps) {
  const [currentContent, setCurrentContent] = useState(originalContent);
  const [refinedContent, setRefinedContent] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      setCurrentContent(originalContent);
      setRefinedContent('');
    }
  }, [isOpen, originalContent]);

  const handleRefineClick = () => {
    startTransition(async () => {
      try {
        const result = await refineContent({ content: currentContent });
        if (result.refinedContent) {
          setRefinedContent(result.refinedContent);
        } else {
            throw new Error("AI refinement failed to produce content.");
        }
      } catch (error) {
        console.error('AI Refinement Error:', error);
        toast({
          variant: 'destructive',
          title: 'Uh oh! Something went wrong.',
          description: 'There was a problem with the AI refinement. Please try again.',
        });
      }
    });
  };

  const handleUseRefinedText = () => {
    onRefine(refinedContent);
    setIsOpen(false);
    toast({
        title: 'Content Updated!',
        description: 'Your bio has been updated with the AI-refined text.',
    });
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(refinedContent);
    toast({
        title: 'Copied to clipboard!',
    });
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="font-headline flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            AI Content Refinement
          </DialogTitle>
          <DialogDescription>
            Use AI to improve your professional summary. You can edit the text below and then ask the AI to refine it.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
                <h3 className="font-semibold text-sm">Your Text</h3>
                <Textarea
                    value={currentContent}
                    onChange={(e) => setCurrentContent(e.target.value)}
                    className="h-64 resize-none"
                    placeholder="Enter your text here..."
                />
            </div>
            <div className="space-y-2 relative">
                <h3 className="font-semibold text-sm">AI Refined Text</h3>
                 {isPending ? (
                    <div className="space-y-2">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-6 w-5/6" />
                        <Skeleton className="h-6 w-full" />
                    </div>
                ) : refinedContent ? (
                    <>
                        <Textarea
                            value={refinedContent}
                            readOnly
                            className="h-64 resize-none bg-secondary"
                        />
                        <Button variant="ghost" size="icon" className="absolute top-8 right-1" onClick={handleCopyToClipboard}>
                            <Copy className="h-4 w-4" />
                            <span className="sr-only">Copy</span>
                        </Button>
                    </>
                ) : (
                    <div className="h-64 flex flex-col items-center justify-center rounded-md border border-dashed text-center p-4">
                        <p className="text-sm text-muted-foreground">Click &quot;Refine with AI&quot; to see the magic happen here.</p>
                    </div>
                )}
            </div>
        </div>

        <DialogFooter className="flex-col-reverse sm:flex-row sm:justify-between w-full">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
            </Button>
            <div className="flex flex-col-reverse sm:flex-row sm:gap-2">
                <Button onClick={handleRefineClick} disabled={isPending || !currentContent}>
                    {isPending ? 'Refining...' : 'Refine with AI'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                {refinedContent && (
                    <Button onClick={handleUseRefinedText} disabled={isPending}>
                        <Check className="mr-2 h-4 w-4" />
                        Use This Text
                    </Button>
                )}
            </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
