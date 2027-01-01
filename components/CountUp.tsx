"use client";
import { useCountUp } from "./use-count-up";

type Props = {
  to: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  formatter?: (v: number) => string;
};

export function CountUp({ to, duration = 1800, decimals = 0, prefix = "", suffix = "", formatter }: Props) {
  const { ref, value } = useCountUp<HTMLSpanElement>(to, { duration });

  const display = formatter
    ? formatter(value)
    : value.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
