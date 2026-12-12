type SectionTitleProps = {
  title: string;
  subtitle: string;
  dark?: boolean;
  lineWidth?: string;
};

// Section heading with the underline and the small blue subtitle
// (was section .title + ::before + ::after in App.css)
export default function SectionTitle({ title, subtitle, dark = false, lineWidth = "w-[180px]" }: SectionTitleProps) {
  return (
    <h2 className="relative text-center text-[40px] font-medium mb-[60px] pb-[20px] font-ubuntu">
      {title}
      <span
        aria-hidden="true"
        className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] ${lineWidth} ${dark ? "bg-white" : "bg-[#111]"}`}
      />
      <span
        className={`absolute bottom-[-8px] left-1/2 -translate-x-1/2 text-[20px] text-[#2878c9] px-[5px] ${dark ? "bg-[#111]" : "bg-white"}`}
      >
        {subtitle}
      </span>
    </h2>
  );
}
