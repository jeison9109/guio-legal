"use server";

import { z } from 'zod';
import { generateBlogTitles } from '@/ai/flows/generate-blog-titles';

const contactFormSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  subject: z.string(),
  message: z.string(),
});

export async function submitContactForm(values: z.infer<typeof contactFormSchema>) {
  try {
    const parsedData = contactFormSchema.parse(values);
    console.log("Contact form submitted:", parsedData);
    // Here you would typically send an email, save to a database, etc.
    // For this example, we'll just simulate a successful submission.
    return { success: true };
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return { success: false, error: "Failed to submit form." };
  }
}

const blogTitleGeneratorSchema = z.object({
  keywords: z.string().min(3, "Please enter at least one keyword."),
});

export async function generateTitlesAction(values: z.infer<typeof blogTitleGeneratorSchema>) {
    try {
        const parsedData = blogTitleGeneratorSchema.parse(values);
        const result = await generateBlogTitles({ keywords: parsedData.keywords });
        
        // Assuming result.titles is a string with numbered items, let's parse it into an array
        const titlesArray = result.titles
            .split('\n')
            .map(line => line.replace(/^\d+\.\s*/, '').trim()) // remove numbering
            .filter(line => line.length > 0);

        return { success: true, titles: titlesArray };

    } catch (error) {
        console.error("Error generating blog titles:", error);
        if (error instanceof z.ZodError) {
            return { success: false, error: "Invalid input." };
        }
        return { success: false, error: "Failed to generate titles." };
    }
}
