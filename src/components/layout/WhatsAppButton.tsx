"use client";

import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CONTACT_INFO } from '@/lib/constants';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons';

export default function WhatsAppButton() {
  const baseWhatsappUrl = 'https://wa.me/';
  const predefinedMessage = 'Hola, me comunico desde la página web de GUIO LEGAL. Quiero más información.';

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          size="icon"
          className="fixed bottom-6 right-6 h-16 w-16 rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 focus:bg-green-600 animate-pulse"
          aria-label="Contactar por WhatsApp"
        >
          <WhatsAppIcon className="h-8 w-8" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 mr-4 mb-2" side="top" align="end">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none font-headline">Contactar por WhatsApp</h4>
            <p className="text-sm text-muted-foreground">
              Selecciona un número para iniciar la conversación.
            </p>
          </div>
          <div className="grid gap-2">
            {CONTACT_INFO.phones.map((phone) => (
              <a
                key={phone.number}
                href={`${baseWhatsappUrl}${phone.number}?text=${encodeURIComponent(predefinedMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <Button variant="outline" className="w-full justify-start">
                  <Phone className="mr-2 h-4 w-4" /> Contactar al {phone.display}
                </Button>
              </a>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
