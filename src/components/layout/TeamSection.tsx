import { teamMembers } from "@/lib/data";
import { TeamMemberCard } from "@/components/team-member-card";
import { enhanceLawyerProfile } from "@/ai/flows/lawyer-profile-badges";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { StructuredData } from "./structured-data";

export async function TeamSection() {
  const availableBadges = ["Insolvencia", "Laboral", "Administrativo", "Probatorio", "Civil/Comercial", "Familia"];
  
  const enhancedTeamMembers = await Promise.all(
    teamMembers.map(async (member) => {
      try {
        const result = await enhanceLawyerProfile({
          biography: member.biography,
          availableBadges: availableBadges,
        });
        return { ...member, badges: result.expertiseBadges };
      } catch (error) {
        console.error(`Failed to enhance profile for ${member.name}:`, error);
        return { ...member, badges: [] };
      }
    })
  );

  const teamPhotos = [
    PlaceHolderImages.find(p => p.id === 'team-slider-1'),
    PlaceHolderImages.find(p => p.id === 'team-slider-2'),
  ].filter(Boolean);

  const personSchema = {
    '@context': 'https://schema.org',
    '@graph': teamMembers.map(member => {
        const memberImage = PlaceHolderImages.find(p => p.id === member.image);
        return {
        '@type': 'Person',
        name: member.name,
        jobTitle: member.role,
        image: memberImage?.imageUrl || '',
        worksFor: {
            '@type': 'LegalService',
            name: 'GUIO LEGAL',
        },
        sameAs: [],
        knowsAbout: member.knowsAbout,
    }})
  };


  return (
    <section id="equipo" className="bg-background section-padding">
      <StructuredData data={personSchema} />
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl font-headline">
            Nuestro Equipo
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Profesionales comprometidos con tu causa.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {enhancedTeamMembers.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>

        {teamPhotos.length > 0 && (
          <div className="mt-20">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full max-w-4xl mx-auto"
            >
              <CarouselContent>
                {teamPhotos.map((photo, index) => photo && (
                  <CarouselItem key={index}>
                    <Card className="overflow-hidden">
                      <CardContent className="p-0">
                        <Image
                          src={photo.imageUrl}
                          alt={photo.description}
                          data-ai-hint={photo.imageHint}
                          width={800}
                          height={600}
                          className="w-full h-auto object-cover"
                        />
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground/20" />
              <CarouselNext className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground/20" />
            </Carousel>
          </div>
        )}
      </div>
    </section>
  );
}
