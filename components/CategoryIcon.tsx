import {
  Atom,
  Blocks,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  Code2,
  Cpu,
  Database,
  Hammer,
  Layers,
  Megaphone,
  Palette,
  Scale,
  Shield,
  Zap,
} from 'lucide-react'

interface CategoryIconProps {
  category?: string
  className?: string
}

export function CategoryIcon({ category = 'all', className = 'w-4 h-4' }: CategoryIconProps) {
  switch (category.toLowerCase()) {
    case 'ai':
      return <Bot className={className} aria-hidden="true" />
    case 'datascience':
      return <Database className={className} aria-hidden="true" />
    case 'cybersecurity':
      return <Shield className={className} aria-hidden="true" />
    case 'quantum':
      return <Atom className={className} aria-hidden="true" />
    case 'web3':
      return <Blocks className={className} aria-hidden="true" />
    case 'software':
      return <Code2 className={className} aria-hidden="true" />
    case 'academic':
      return <BookOpen className={className} aria-hidden="true" />
    case 'technical':
      return <Cpu className={className} aria-hidden="true" />
    case 'business':
      return <Briefcase className={className} aria-hidden="true" />
    case 'marketing':
      return <Megaphone className={className} aria-hidden="true" />
    case 'legal':
      return <Scale className={className} aria-hidden="true" />
    case 'design':
      return <Palette className={className} aria-hidden="true" />
    case 'government':
      return <Building2 className={className} aria-hidden="true" />
    case 'other':
    case 'craft':
      return <Hammer className={className} aria-hidden="true" />
    case 'all':
      return <Layers className={className} aria-hidden="true" />
    default:
      return <Zap className={className} aria-hidden="true" />
  }
}

