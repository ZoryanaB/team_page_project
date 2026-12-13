
type TeamHeaderProps = {
  title: string;
};

const TeamHeader = ({ title }: TeamHeaderProps) => (
  <>
    <h1
      id="team-title"
      className="m-0 text-center text-2xl font-normal tracking-wide text-[#f5f0f7] sm:text-3xl lg:text-4xl"
    >
      {title}
    </h1>

    <div
      className="mx-auto mb-16 mt-4 h-[5px] w-[120px] rounded-full bg-[#f1d52b] sm:mb-20"
      aria-hidden="true"
    />
  </>
);

export default TeamHeader;