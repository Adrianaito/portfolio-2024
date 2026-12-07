import { cn } from "@/app/_lib/utils";

type ContentLinkProps = {
  title: string;
  link: string | "#";
  icon?: React.ReactNode;
  className?: string;
  download?: boolean;
  newTab?: boolean;
};

export function CardLink({
  title,
  link,
  icon,
  className,
  download,
  newTab = true,
}: ContentLinkProps) {
  return (
    <div className="z-10 sm:col-span-6 group/link-bottom mt-4">
      <div className="leading-snug text-link ">
        <a
          href={link}
          target={newTab ? "_blank" : undefined}
          rel={newTab ? "noreferrer" : undefined}
          download={download}
          className={cn(
            "inline-flex",
            "items-baseline",
            "font-common",
            "leading-tight",
            "text-link",
            "lg:group-hover/link-bottom:text-link-hover",
            className
          )}
        >
          <span className="text-md flex">
            {title}
            <span className="inline-block pl-1 self-center">{icon}</span>
          </span>
        </a>
      </div>
    </div>
  );
}
