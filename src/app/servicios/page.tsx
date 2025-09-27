import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from 'next/link';
import { SERVICES_PERSONAS, SERVICES_EMPRESAS } from "@/lib/constants"
import { ArrowRight } from "lucide-react";

export default function ServiciosPage() {
  return (
    <>
      <section className="section-padding bg-primary/10">
        <div className="container mx-auto text-center">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Nuestros Servicios</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Soluciones legales a la medida de tus necesidades. Brindamos asesoría experta tanto a personas como a empresas en diversas áreas del derecho.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          <Tabs defaultValue="personas" className="w-full">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto h-auto">
              <TabsTrigger value="personas" className="py-2 text-base">Para Personas</TabsTrigger>
              <TabsTrigger value="empresas" className="py-2 text-base">Para Empresas</TabsTrigger>
            </TabsList>
            <TabsContent value="personas" className="mt-12">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {SERVICES_PERSONAS.map((service) => (
                  <Card key={service.title} className="flex flex-col hover:shadow-xl transition-shadow duration-300">
                    <CardHeader className="flex-row items-center gap-4">
                       <div className="bg-primary text-primary-foreground rounded-md p-3">
                        <service.icon className="h-6 w-6" />
                      </div>
                      <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <CardDescription>{service.description}</CardDescription>
                    </CardContent>
                    <CardFooter>
                      <Button asChild variant="link" className="w-full text-primary">
                         <Link href={service.href}>
                           Más información <ArrowRight className="ml-2 h-4 w-4" />
                         </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="empresas" className="mt-12">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {SERVICES_EMPRESAS.map((service) => (
                  <Card key={service.title} className="flex flex-col hover:shadow-xl transition-shadow duration-300">
                     <CardHeader className="flex-row items-center gap-4">
                       <div className="bg-primary text-primary-foreground rounded-md p-3">
                        <service.icon className="h-6 w-6" />
                      </div>
                      <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <CardDescription>{service.description}</CardDescription>
                    </CardContent>
                    <CardFooter>
                       <Button asChild variant="link" className="w-full text-primary">
                         <Link href={service.href}>
                           Más información <ArrowRight className="ml-2 h-4 w-4" />
                         </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </>
  )
}
