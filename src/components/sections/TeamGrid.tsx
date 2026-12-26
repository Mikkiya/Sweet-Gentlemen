import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import type { TeamMember } from "@/content/team";

export function TeamGrid({ team }: { team: TeamMember[] }) {
  return (
    <div className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-6">
      {team.map((member, index) => (
        <div key={`${member.name}-${index}`} className="flex flex-col gap-[18px]">
          <ImagePlaceholder ratio="3/4" label={member.imageAlt} />
          <div className="flex flex-col gap-2">
            <h3 className="text-[20px] leading-[1.2]">{member.name}</h3>
            <span className="label text-cocoa">{member.role}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
