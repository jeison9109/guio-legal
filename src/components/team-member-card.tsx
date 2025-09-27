import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  biography: string;
  badges: string[];
}

interface TeamMemberCardProps {
  member: TeamMember;
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  const memberImage = PlaceHolderImages.find(p => p.id === member.image);

  return (
    <Card className="flex flex-col text-center hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        {memberImage && (
          <Image
            src={memberImage.imageUrl}
            alt={`Foto de ${member.name}`}
            data-ai-hint={memberImage.imageHint}
            width={150}
            height={150}
            className="rounded-full mx-auto mb-4 border-4 border-primary/10 object-cover aspect-square"
          />
        )}
        <CardTitle className="font-headline text-xl">{member.name}</CardTitle>
        <CardDescription className="text-accent font-semibold">{member.role}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <p className="text-muted-foreground text-sm">{member.biography}</p>
        {member.badges && member.badges.length > 0 && (
          <div className="flex flex-wrap gap-2 justify-center pt-2">
            {member.badges.map((badge, index) => (
              <Badge key={index} variant="secondary">{badge}</Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
