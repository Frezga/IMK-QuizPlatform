import {
  BarChart3,
  Globe,
  RotateCcw,
  Equal,
  ShieldAlert,
  Eye,
  Gauge,
  Sparkles,
  LifeBuoy,
  HelpCircle,
} from "lucide-vue-next";

const CARD_PALETTES = {
  "01": {
    accent: "#32B5F6",
    iconBg: "bg-[#32B5F6] text-white",
    bar: "bg-[#32B5F6]",
    shadow: "shadow-[4px_4px_0_#32B5F6]",
    icon: BarChart3,
  },
  "02": {
    accent: "#FFC83D",
    iconBg: "bg-[#FFC83D] text-[#1E1B2E]",
    bar: "bg-[#FFC83D]",
    shadow: "shadow-[4px_4px_0_#FFC83D]",
    icon: Globe,
  },
  "03": {
    accent: "#FF7BC3",
    iconBg: "bg-[#FF7BC3] text-white",
    bar: "bg-[#FF7BC3]",
    shadow: "shadow-[4px_4px_0_#FF7BC3]",
    icon: RotateCcw,
  },
  "04": {
    accent: "#20D49B",
    iconBg: "bg-[#20D49B] text-white",
    bar: "bg-[#20D49B]",
    shadow: "shadow-[4px_4px_0_#20D49B]",
    icon: Equal,
  },
  "05": {
    accent: "#8B6BFF",
    iconBg: "bg-[#8B6BFF] text-white",
    bar: "bg-[#8B6BFF]",
    shadow: "shadow-[4px_4px_0_#8B6BFF]",
    icon: ShieldAlert,
  },
  "06": {
    accent: "#FF9D6E",
    iconBg: "bg-[#FF9D6E] text-white",
    bar: "bg-[#FF9D6E]",
    shadow: "shadow-[4px_4px_0_#FF9D6E]",
    icon: Eye,
  },
  "07": {
    accent: "#76CE37",
    iconBg: "bg-[#76CE37] text-white",
    bar: "bg-[#76CE37]",
    shadow: "shadow-[4px_4px_0_#76CE37]",
    icon: Gauge,
  },
  "08": {
    accent: "#FF6B6B",
    iconBg: "bg-[#FF6B6B] text-white",
    bar: "bg-[#FF6B6B]",
    shadow: "shadow-[4px_4px_0_#FF6B6B]",
    icon: Sparkles,
  },
  "09": {
    accent: "#38BDF8",
    iconBg: "bg-[#38BDF8] text-white",
    bar: "bg-[#38BDF8]",
    shadow: "shadow-[4px_4px_0_#38BDF8]",
    icon: LifeBuoy,
  },
  10: {
    accent: "#FBBF24",
    iconBg: "bg-[#FBBF24] text-[#1E1B2E]",
    bar: "bg-[#FBBF24]",
    shadow: "shadow-[4px_4px_0_#FBBF24]",
    icon: HelpCircle,
  },
};

export function getCardTheme(number) {
  return CARD_PALETTES[number] || CARD_PALETTES["01"];
}
