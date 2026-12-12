import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

// Centered content area used by every section (was .max-width in App.css)
export default function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`max-w-[1300px] mx-auto px-[80px] max-[1200px]:max-w-[930px] max-[690px]:px-[23px] ${className}`}>
      {children}
    </div>
  );
}
