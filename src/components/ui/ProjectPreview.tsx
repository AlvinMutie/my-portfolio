import type { ProjectItem } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ShieldCheck, MapPin, Wifi, Brain, Smartphone, HeartPulse, Calendar, ShoppingBag } from "lucide-react";

const PREVIEW_META: Record<
  ProjectItem["previewType"],
  { icon: typeof ShieldCheck; badge: string; lines: string[] }
> = {
  shuleni: {
    icon: ShieldCheck,
    badge: "shuleniadvantage.co.ke",
    lines: ["QR ID Cards", "Gate Security", "Attendance & Fees"],
  },
  kazini: {
    icon: MapPin,
    badge: "kaziniadvantage.co.ke",
    lines: ["Branch QR Poster", "5–40m GPS Fence", "Payroll Exports"],
  },
  homenet: {
    icon: Wifi,
    badge: "github.com/AlvinMutie/HomeNet",
    lines: ["mDNS Discovery", "OUI Fingerprinting", "Device Trust Tags"],
  },
  edvantage: {
    icon: Brain,
    badge: "github.com/AlvinMutie/Edvantage",
    lines: ["Random Forest ML", "Risk Scoring", "Interventions"],
  },
  mifi: {
    icon: Smartphone,
    badge: "github.com/AlvinMutie/mifi-manager",
    lines: ["React Native", "Adapter Pattern", "Huawei HiLink"],
  },
  neodesk: {
    icon: HeartPulse,
    badge: "github.com/AlvinMutie/NBU_Care",
    lines: ["Weight Dosing", "SBAR Handovers", "Audit Trails"],
  },
  fcsd: {
    icon: Calendar,
    badge: "github.com/AlvinMutie/FCSD",
    lines: ["Adaptive Schedule", "Job Pipeline", "Chrome Extension"],
  },
  inventory: {
    icon: ShoppingBag,
    badge: "github.com/AlvinMutie/Inventory_syst",
    lines: ["Size Stock Track", "WhatsApp Orders", "Admin Shortcut"],
  },
};

export default function ProjectPreview({
  project,
  className,
}: {
  project: ProjectItem;
  className?: string;
}) {
  const meta = PREVIEW_META[project.previewType];
  const Icon = meta.icon;

  return (
    <div
      className={cn(
        "relative w-full h-full min-h-[190px] overflow-hidden rounded-2xl border border-[var(--border)] flex flex-col justify-between p-5 transition-colors",
        project.accentBg,
        className
      )}
    >
      <div aria-hidden="true" className="absolute inset-0 paper-grain opacity-75" />

      <div className="relative z-10 flex items-center justify-between gap-2 pr-10 text-[10px] font-mono text-[var(--muted)]">
        <span className="truncate">{meta.badge}</span>
        <span className={cn("font-semibold shrink-0", project.accentText)}>
          {project.number}
        </span>
      </div>

      <div className="relative z-10 flex flex-col items-start gap-3">
        <div className="size-11 rounded-2xl bg-white/90 dark:bg-zinc-900/90 border border-[var(--border)] flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-105">
          <Icon className={cn("size-5", project.accentText)} />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {meta.lines.map((line) => (
            <span
              key={line}
              className="px-2.5 py-1 rounded-full bg-white/85 dark:bg-zinc-900/85 border border-[var(--border)] font-mono text-[10px] text-[var(--foreground)]"
            >
              {line}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
