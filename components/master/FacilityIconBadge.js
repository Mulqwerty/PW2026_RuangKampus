import {
  CheckCircle,
  Wifi,
  Tv,
  Mic,
  Monitor,
  Projector,
  Snowflake,
  Speaker,
  Zap,
  Coffee,
  Users,
  Shield,
} from "lucide-react";

const ICON_COMPONENTS = {
  CheckCircle,
  Wifi,
  Tv,
  Mic,
  Monitor,
  Projector,
  Snowflake,
  Speaker,
  Zap,
  Coffee,
  Users,
  Shield,
};

export default function FacilityIconBadge({ nama, ikon = "CheckCircle" }) {
  const Icon = ICON_COMPONENTS[ikon] || CheckCircle;
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700">
      <Icon className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
      <span>{nama}</span>
    </span>
  );
}
