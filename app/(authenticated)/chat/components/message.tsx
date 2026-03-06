import { ComponentProps } from "react";

export default function Message({
  by,
  children,
  ...props
}: {
  by: string;
} & ComponentProps<"span">) {
  return (
    <span key={Math.random()} {...props}>
      <span className="text-muted-foreground">{by}</span>: {children}
    </span>
  );
}
