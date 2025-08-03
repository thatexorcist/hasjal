"use client";

import * as React from "react";
import Image from "next/image";
import { Upload, Loader2, Wand2, Copy } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { generateCaptionAction } from "@/app/actions";

export function CaptionGenerator() {
  const [file, setFile] = React.useState<File | null>(null);
  const [preview, setPreview] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [result, setResult] = React.useState<{ caption: string; anecdote: string } | null>(null);
  const { toast } = useToast();
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          variant: "destructive",
          title: "File too large",
          description: "Please upload an image smaller than 4MB.",
        });
        return;
      }
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setResult(null); // Clear previous results
    }
  };

  const handleSubmit = async () => {
    if (!file || !preview) {
      toast({
        variant: "destructive",
        title: "No file selected",
        description: "Please select an image to generate a caption.",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const result = await generateCaptionAction({ photoDataUri: preview });
      setResult(result);
    } catch (error) {
      console.error("Error generating caption:", error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Could not generate caption. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: `The ${field} has been copied to your clipboard.`,
    });
  };

  return (
    <Card className="max-w-4xl mx-auto shadow-xl overflow-hidden">
      <CardContent className="p-0 md:grid md:grid-cols-2">
        <div className="p-6 md:p-8 flex flex-col items-center justify-center bg-muted/30">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/png, image/jpeg, image/webp"
          />
          {preview ? (
            <div className="relative w-full aspect-square rounded-lg overflow-hidden group">
              <Image src={preview} alt="Image preview" fill className="object-cover" />
              <Button 
                variant="outline"
                size="sm"
                className="absolute top-4 right-4 z-10"
                onClick={() => fileInputRef.current?.click()}>
                Change
              </Button>
            </div>
          ) : (
            <div
              className="flex flex-col items-center justify-center w-full aspect-square rounded-lg border-2 border-dashed border-muted-foreground/30 hover:border-primary transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-12 h-12 text-muted-foreground" />
              <p className="mt-4 font-semibold">Click to upload an image</p>
              <p className="text-sm text-muted-foreground">PNG, JPG, or WEBP (max 4MB)</p>
            </div>
          )}
           <Button onClick={handleSubmit} disabled={isLoading || !file} className="w-full mt-6 text-lg py-6">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Generating...
              </>
            ) : (
                <>
                <Wand2 className="mr-2 h-5 w-5" />
                Generate
                </>
            )}
          </Button>
        </div>
        
        <div className="p-6 md:p-8">
            <h3 className="font-headline text-2xl font-bold">Generated Story</h3>
            <p className="text-muted-foreground mb-6">Here's what our AI storyteller came up with.</p>

            {isLoading ? (
                 <div className="space-y-6 animate-pulse">
                    <div className="space-y-2">
                        <div className="h-4 w-1/4 bg-muted rounded"></div>
                        <div className="h-16 bg-muted rounded-md"></div>
                    </div>
                    <div className="space-y-2">
                        <div className="h-4 w-1/4 bg-muted rounded"></div>
                        <div className="h-24 bg-muted rounded-md"></div>
                    </div>
                 </div>
            ) : result ? (
            <div className="space-y-6">
              <div>
                <LabelWithCopy label="Suggested Caption" onCopy={() => copyToClipboard(result.caption, 'caption')} />
                <Textarea readOnly value={result.caption} className="mt-2 h-24" />
              </div>
              <div>
                <LabelWithCopy label="Romantic Anecdote" onCopy={() => copyToClipboard(result.anecdote, 'anecdote')} />
                <Textarea readOnly value={result.anecdote} className="mt-2 h-36" />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center h-full text-muted-foreground p-8 bg-muted/20 rounded-lg">
                <Wand2 className="w-12 h-12 mb-4" />
                <p>Your AI-generated caption and anecdote will appear here.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function LabelWithCopy({ label, onCopy }: {label: string; onCopy: () => void}) {
    return (
        <div className="flex items-center justify-between">
            <label className="text-sm font-medium">{label}</label>
            <Button variant="ghost" size="sm" onClick={onCopy} className="text-muted-foreground">
                <Copy className="h-4 w-4 mr-2" />
                Copy
            </Button>
        </div>
    )
}
