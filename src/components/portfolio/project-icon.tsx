import {
  Bot,
  Code2,
  MessagesSquare,
  Wifi,
  ArrowLeftRight,
  ImageDown,
  ScanFace,
  Hospital,
  Utensils,
  ClipboardList,
} from "lucide-react";
const icons = [
  Bot,
  ClipboardList,
  Code2,
  MessagesSquare,
  Wifi,
  ArrowLeftRight,
  ImageDown,
  ScanFace,
  Hospital,
  Utensils,
];
const tones = ["violet", "amber", "cyan", "", "cyan", "violet", "amber", "violet", "cyan", "amber"];
export function ProjectIcon({ index }: { index: number }) {
  const Icon = icons[index] ?? Code2;
  return (
    <span className={`project-icon ${tones[index] ?? ""}`}>
      <Icon strokeWidth={1.6} />
    </span>
  );
}
