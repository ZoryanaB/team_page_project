
type TeamMember = {
  id: string;
  name: string;
  photo: string;
};

type TeamMemberCardProps<T extends TeamMember> = {
  member: T;
  index: number;
  ariaLabel: string;
  onSelect: (member: T, button: HTMLButtonElement) => void;
};

const TeamMemberCard = <T extends TeamMember>({
  member,
  index,
  ariaLabel,
  onSelect,
}: TeamMemberCardProps<T>) => (
  <button
    type="button"
    aria-label={ariaLabel}
    onClick={(event) => onSelect(member, event.currentTarget)}
    style={{
      transform: `translateY(${index % 2 === 0 ? '-8px' : '8px'})`,
    }}
    className="group relative z-0 w-full max-w-[90px] cursor-pointer rounded-full border-0 bg-transparent p-0 transition-all duration-300 hover:z-20 hover:scale-105 focus:z-20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f1d52b] focus-visible:ring-offset-4 focus-visible:ring-offset-[#211a2a]"
  >
    <span className="block aspect-[3/5] w-full overflow-hidden rounded-full bg-[#39313f] shadow-[0_8px_25px_rgba(0,0,0,0.25)]">
      <img
        src={member.photo}
        alt={member.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
    </span>
  </button>
);

export default TeamMemberCard;