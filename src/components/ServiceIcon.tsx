import React from 'react';
import {
  Briefcase,
  SearchCheck,
  GitBranch,
  Globe,
  Wrench,
  Ship,
} from 'lucide-react';
import type { ServiceIconKey } from '../data/services';

interface ServiceIconProps {
  icon: ServiceIconKey;
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({ icon, className = 'w-5 h-5' }) => {
  switch (icon) {
    case 'procurement':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'sourcing':
      return <SearchCheck className={className} aria-hidden="true" />;
    case 'supply-chain':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'import-export':
      return <Globe className={className} aria-hidden="true" />;
    case 'distribution':
      return <Wrench className={className} aria-hidden="true" />;
    case 'logistics':
      return <Ship className={className} aria-hidden="true" />;
  }
};
