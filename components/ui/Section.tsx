import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Container from "./Container";

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  background?: "white" | "gray";
  containerClassName?: string;
}

export default function Section({
  children,
  id,
  className,
  background = "white",
  containerClassName,
}: SectionProps) {
  const bgColors = {
    white: "bg-white",
    gray: "bg-[#F5F5F5]",
  };

  return (
    <section
      id={id}
      className={cn("py-16 md:py-24", bgColors[background], className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
