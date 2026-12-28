import {
  Smartphone,
  Globe,
  ShieldCheck,
  BrainCircuit,
  Server,
  Wrench,
} from "lucide-react";
import type { ServiceItem } from "@/lib/site";

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ServiceItem["icon"];
  className?: string;
}) {
  switch (name) {
    case "smartphone":
      return <Smartphone className={className} aria-hidden="true" />;
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "brain":
      return <BrainCircuit className={className} aria-hidden="true" />;
    case "server":
      return <Server className={className} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={className} aria-hidden="true" />;
  }
}
