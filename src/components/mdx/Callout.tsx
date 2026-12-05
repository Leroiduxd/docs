import React from "react";
import { Info, AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react";

type CalloutType = "info" | "warning" | "success" | "danger";

const STYLES: Record<
  CalloutType,
  { accent: string; bg: string; Icon: React.ElementType }
> = {
  info: {
    accent: "var(--accent)",
    bg: "var(--surface-1)",
    Icon: Info,
  },
  warning: {
    accent: "var(--warning)",
    bg: "var(--surface-1)",
    Icon: AlertTriangle,
  },
  success: {
    accent: "var(--positive)",
    bg: "var(--surface-1)",
    Icon: CheckCircle2,
  },
  danger: {
    accent: "var(--negative)",
    bg: "var(--surface-1)",
    Icon: ShieldAlert,
  },
};

export function Callout({
  type = "info",
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}) {
  const { accent, bg, Icon } = STYLES[type];
  return (
    <div
      className="my-5 rounded-xl border p-4 text-[13.5px] leading-relaxed"
      style={{
        backgroundColor: bg,
        borderColor: "var(--separator)",
        borderLeft: `3px solid ${accent}`,
      }}
    >
      <div className="flex items-start gap-3">
        <Icon className="w-4 h-4 mt-0.5 shrink-0" style={{ color: accent }} />
        <div className="min-w-0 flex-1">
          {title && (
            <div className="font-medium text-[13.5px] mb-1" style={{ color: "var(--text-primary)" }}>
              {title}
            </div>
          )}
          <div style={{ color: "var(--text-secondary)" }}>{children}</div>
        </div>
      </div>
    </div>
  );
}
