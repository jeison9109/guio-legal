"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { generateTitlesAction } from '@/lib/actions';
import { useState } from 'react';
import { Loader2, Wand2, ClipboardCopy } from 'lucide-react';

const formSchema = z.object({
  keywords: z.string().min(3, { message: "Introduce al menos una palabra clave." }),
});

export default function BlogTitleGeneratorForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedTitles, setGeneratedTitles] = useState<string[]>([]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      keywords: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    setGeneratedTitles([]);
    const result = await generateTitlesAction(values);
    setIsSubmitting(false);

    if (result.success && result.titles) {
      setGeneratedTitles(result.titles);
      toast({
        title: "Títulos Generados",
        description: "Aquí tienes algunas ideas para tu próximo artículo.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Error al Generar",
        description: result.error || "Hubo un problema al generar los títulos. Por favor, inténtalo de nuevo.",
      });
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      description: "Título copiado al portapapeles.",
    });
  };

  return (
    <Card className="shadow-lg">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Generar Ideas</CardTitle>
            <CardDescription>
              Escribe palabras clave separadas por comas (ej: insolvencia, pensiones, divorcio express).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="keywords"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Palabras Clave</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Ej: insolvencia persona natural Bucaramanga, abogado pensiones Colombia..."
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generando...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Generar Títulos
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>
      
      {(isSubmitting || generatedTitles.length > 0) && (
        <CardContent>
            <h3 className="font-headline text-xl mb-4">Resultados</h3>
            {isSubmitting && (
                <div className="space-y-3">
                    <div className="animate-pulse bg-muted h-8 rounded-md w-full"></div>
                    <div className="animate-pulse bg-muted h-8 rounded-md w-5/6"></div>
                    <div className="animate-pulse bg-muted h-8 rounded-md w-full"></div>
                </div>
            )}
            {generatedTitles.length > 0 && (
                <ul className="space-y-3">
                {generatedTitles.map((title, index) => (
                    <li key={index} className="flex items-center justify-between bg-muted/50 p-3 rounded-md">
                    <span className="flex-1 pr-4">{title}</span>
                    <Button variant="ghost" size="icon" onClick={() => copyToClipboard(title)}>
                        <ClipboardCopy className="h-4 w-4" />
                        <span className="sr-only">Copiar</span>
                    </Button>
                    </li>
                ))}
                </ul>
            )}
        </CardContent>
      )}
    </Card>
  );
}
