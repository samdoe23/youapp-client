import { cn } from "@/lib/utils";
import { ComponentProps } from "react";

export default function Message({
  by,
  children,
  timestamp,
  className,
  ...props
}: {
  by: string;
  timestamp: string;
} & ComponentProps<"span">) {
  return (
    <span className={className} key={Math.random()} {...props}>
      <span className="font-mono text-muted-foreground">
        [
        {new Date(timestamp).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })}
        ]
      </span>{" "}
      <span className="text-muted-foreground">{by}</span>: {children}
    </span>
  );
}
