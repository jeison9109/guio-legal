import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, BrainCircuit } from 'lucide-react';
import { Input } from '@/components/ui/input';

const blogPosts = [
  {
    title: 'Insolvencia en Colombia: Guía completa 2025',
    description: 'Entiende los cambios en la ley de insolvencia y cómo puedes acogerte para reorganizar tus finanzas.',
    image: PlaceHolderImages.find(p => p.id === 'blog-post-1'),
    date: 'Septiembre 05, 2025',
    category: 'Insolvencia',
  },
  {
    title: 'Divorcio Express: Lo que debes saber sobre la nueva ley',
    description: 'Descubre los beneficios y el proceso simplificado del divorcio de mutuo acuerdo ante notaría.',
    image: PlaceHolderImages.find(p => p.id === 'blog-post-2'),
    date: 'Agosto 28, 2025',
    category: 'Derecho de Familia',
  },
  {
    title: '¿Cómo calcular tu pensión en Colombia?',
    description: 'Te explicamos los factores clave y los pasos para proyectar tu mesada pensional correctamente.',
    image: PlaceHolderImages.find(p => p.id === 'blog-post-3'),
    date: 'Agosto 15, 2025',
    category: 'Pensiones',
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="section-padding bg-primary/10">
        <div className="container mx-auto text-center">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Blog de Noticias Legales</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Mantente informado sobre las últimas novedades del derecho en Colombia. Análisis, guías y consejos de nuestros expertos.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-4 gap-12">
            <div className="lg:col-span-3">
              <div className="grid gap-8">
                {blogPosts.map((post) => (
                  <Card key={post.title} className="flex flex-col md:flex-row overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    {post.image && (
                      <div className="md:w-1/3">
                        <Image
                          src={post.image.imageUrl}
                          alt={post.image.description}
                          data-ai-hint={post.image.imageHint}
                          width={400}
                          height={300}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-col justify-between md:w-2/3">
                      <CardHeader>
                        <p className="text-sm text-accent font-semibold">{post.category}</p>
                        <CardTitle className="font-headline text-2xl">{post.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{post.description}</p>
                      </CardContent>
                      <CardFooter className="flex justify-between items-center">
                        <p className="text-xs text-muted-foreground">{post.date}</p>
                        <Button variant="link" asChild className="text-primary">
                           <Link href="#">Leer más <ArrowRight className="ml-2 h-4 w-4" /></Link>
                        </Button>
                      </CardFooter>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
            <aside className="lg:col-span-1 space-y-8">
              <Card className="bg-primary text-primary-foreground p-6">
                <BrainCircuit className="h-10 w-10 mb-4 text-accent" />
                <h3 className="font-headline text-xl font-semibold">Generador de Ideas para Blog</h3>
                <p className="mt-2 text-sm opacity-80 mb-4">
                  Usa nuestra herramienta de IA para generar títulos de blog optimizados para SEO basados en palabras clave.
                </p>
                <Button variant="secondary" asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/blog/generador">Probar Herramienta</Link>
                </Button>
              </Card>
               <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Suscríbete</CardTitle>
                    <p className="text-sm text-muted-foreground">Recibe nuestras noticias en tu email.</p>
                </CardHeader>
                <CardContent>
                    <form className="flex flex-col space-y-2">
                        <Input type="email" placeholder="tu@email.com" />
                        <Button type="submit">Suscribirme</Button>
                    </form>
                </CardContent>
               </Card>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
