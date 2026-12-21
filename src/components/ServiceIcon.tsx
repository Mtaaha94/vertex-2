import {
  Blocks,
  BrainCircuit,
  Building2,
  Cloud,
  Code2,
  Database,
  Eye,
  Globe,
  Layers,
  Server,
  Smartphone,
} from 'lucide-react';
import type { ServiceItem } from '../data/services';

interface ServiceIconProps {
  name: ServiceItem['iconName'];
  className?: string;
}

export function ServiceIcon({ name, className = 'w-6 h-6' }: ServiceIconProps) {
  switch (name) {
    case 'Globe':
      return <Globe className={className} strokeWidth={1.75} />;
    case 'Code2':
      return <Code2 className={className} strokeWidth={1.75} />;
    case 'Smartphone':
      return <Smartphone className={className} strokeWidth={1.75} />;
    case 'BrainCircuit':
      return <BrainCircuit className={className} strokeWidth={1.75} />;
    case 'Eye':
      return <Eye className={className} strokeWidth={1.75} />;
    case 'Building2':
      return <Building2 className={className} strokeWidth={1.75} />;
    case 'Layers':
      return <Layers className={className} strokeWidth={1.75} />;
    case 'Server':
      return <Server className={className} strokeWidth={1.75} />;
    case 'Database':
      return <Database className={className} strokeWidth={1.75} />;
    case 'Cloud':
      return <Cloud className={className} strokeWidth={1.75} />;
    case 'Blocks':
      return <Blocks className={className} strokeWidth={1.75} />;
    default:
      return <Code2 className={className} strokeWidth={1.75} />;
  }
}
