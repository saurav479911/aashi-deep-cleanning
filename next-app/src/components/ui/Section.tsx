import * as React from "react";
import { cn } from "@/lib/utils";

// Container ensures consistent max-width and padding
const Container = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("mx-auto w-full max-w-[1600px] px-5 md:px-8 lg:px-16 2xl:px-24", className)}
    {...props}
  />
));
Container.displayName = "Container";

// Section provides consistent vertical padding
const Section = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className, ...props }, ref) => (
  <section
    ref={ref}
    className={cn("py-16 md:py-24", className)}
    {...props}
  />
));
Section.displayName = "Section";

// SectionHeading for standard H2 + paragraph combo
interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
}

const SectionHeading = React.forwardRef<HTMLDivElement, SectionHeadingProps>(
  ({ className, title, subtitle, align = "center", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "mb-12 md:mb-16",
          {
            "text-left": align === "left",
            "text-center mx-auto": align === "center",
            "text-right": align === "right",
          },
          className
        )}
        {...props}
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-4">
          {title}
        </h2>
        {subtitle && (
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    );
  }
);
SectionHeading.displayName = "SectionHeading";

export { Container, Section, SectionHeading };
