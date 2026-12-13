
import TeamMemberCard from './TeamMemberCard';

type TeamMember = {
  id: string;
  name: string;
  photo: string;
};

type TeamMembersGalleryProps<T extends TeamMember> = {
  members: T[];
  ariaLabel: string;
  viewProfileLabel: string;
  onSelect: (member: T, button: HTMLButtonElement) => void;
};

const TeamMembersGallery = <T extends TeamMember>({
  members,
  ariaLabel,
  viewProfileLabel,
  onSelect,
}: TeamMembersGalleryProps<T>) => (
  <div
    className="mx-auto w-full max-w-[1600px] px-1 py-5"
    aria-label={ariaLabel}
  >
    <div className="grid grid-cols-3 justify-items-center gap-x-3 gap-y-8 sm:grid-cols-6 sm:gap-x-4 sm:gap-y-10 lg:grid-cols-12 lg:gap-x-3 lg:gap-y-8">
      {members.map((member, index) => (
        <TeamMemberCard
          key={member.id}
          member={member}
          index={index}
          ariaLabel={viewProfileLabel.replace('{name}', member.name)}
          onSelect={onSelect}
        />
      ))}
    </div>
  </div>
);

export default TeamMembersGallery;