import { ChevronUp, UsersRound } from "lucide-react";

import facebookLogo from "@/assets/social/facebook.svg";
import instagramLogo from "@/assets/social/instagram.svg";
import xLogo from "@/assets/social/x.svg";
import youtubeLogo from "@/assets/social/youtube-icon.svg";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { festival2026 } from "@/lib/festival";

const socialLinks = [
  { name: "Instagram", href: festival2026.instagramUrl, logo: instagramLogo },
  { name: "Facebook", href: festival2026.facebookUrl, logo: facebookLogo },
  { name: "X (Twitter)", href: festival2026.xUrl, logo: xLogo },
  { name: "YouTube", href: festival2026.youtubeUrl, logo: youtubeLogo },
];

export function FloatingSocialLinks() {
  return (
    <div className="floating-social-links">
      <Popover>
        <PopoverTrigger asChild>
          <Button type="button" className="floating-social-links__trigger">
            <UsersRound aria-hidden="true" />
            Follow us
            <ChevronUp aria-hidden="true" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          side="top"
          align="end"
          sideOffset={8}
          collisionPadding={12}
          aria-label="Follow Pune Book Festival"
          className="floating-social-links__panel w-52 p-2"
        >
          {socialLinks.map(({ name, href, logo }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer">
              <img src={logo} alt="" width={22} height={22} />
              {name}
            </a>
          ))}
        </PopoverContent>
      </Popover>
    </div>
  );
}
