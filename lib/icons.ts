import {
  ClipboardList,
  Database,
  FileSearch,
  Globe,
  GraduationCap,
  Hash,
  Headset,
  House,
  Layers,
  LayoutDashboard,
  Mail,
  Megaphone,
  MessageCircle,
  PenTool,
  Phone,
  ShoppingBag,
  Smartphone,
  Stethoscope,
  WandSparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/**
 * Content refers to icons by key so content/home.ts stays plain data.
 * Brand logos are never drawn as icons (lucide v1 has none, and we don't fake them).
 */
export const icons = {
  phone: Phone,
  chat: MessageCircle,
  workflow: Workflow,
  "doc-search": FileSearch,
  saas: Layers,
  "web-mobile": Smartphone,
  marketing: Megaphone,
  design: PenTool,
  headset: Headset,
  "real-estate": House,
  clinic: Stethoscope,
  retail: ShoppingBag,
  dashboard: LayoutDashboard,
  education: GraduationCap,
  form: ClipboardList,
  enrich: WandSparkles,
  crm: Database,
  email: Mail,
  slack: Hash,
  web: Globe,
} satisfies Record<string, LucideIcon>;

export type IconKey = keyof typeof icons;
