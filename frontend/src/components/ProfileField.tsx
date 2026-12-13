
type ProfileFieldProps = {
  label: string;
  value: string;
};

const ProfileField = ({ label, value }: ProfileFieldProps) => {
  const hasContent = value.trim() !== '' && value.trim() !== '...';

  return (
    <div className="min-w-0">
      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-400">
        {label}
      </p>

      {hasContent && (
        <p className="mt-2 break-words text-sm font-medium leading-relaxed text-[#29232f]">
          {value}
        </p>
      )}
    </div>
  );
};

export default ProfileField;