import awsWaf from '../../assets/logos/aws-waf.svg'
import azure from '../../assets/logos/azure.svg'
import checkov from '../../assets/logos/checkov.svg'
import cloudfront from '../../assets/logos/cloudfront.svg'
import ghidra from '../../assets/logos/ghidra.svg'
import nmap from '../../assets/logos/nmap.svg'
import openvas from '../../assets/logos/openvas.svg'
import {
  siBurpsuite, siGit, siGithubactions, siGooglecloud, siGrafana, siHashcat, siJenkins,
  siKalilinux, siLinux, siMetasploit, siPython, siSnort, siSnyk, siSonarqubecloud, siTerraform,
  siTrivy, siWireshark, siZap, type SimpleIcon,
} from 'simple-icons'
import {
  Activity, ArrowLeftRight, Atom, Bot, BrainCircuit, Cpu, Database,
  FileSearch, KeyRound, LayoutDashboard, MonitorCheck, Radar, ScanSearch, Search,
  Share2, ShieldCheck, Siren, Swords, Webhook, Workflow, type LucideIcon,
} from 'lucide-react'

// Official marks where simple-icons ships them
const BRANDS: Record<string, SimpleIcon> = {
  'Snyk': siSnyk,
  'Trivy': siTrivy,
  'SonarCloud': siSonarqubecloud,
  'Burp Suite': siBurpsuite,
  'OWASP ZAP': siZap,
  'Metasploit': siMetasploit,
  'Google Cloud': siGooglecloud,
  'Python': siPython,
  'Jenkins': siJenkins,
  'GitHub Actions': siGithubactions,
  'Terraform': siTerraform,
  'Git': siGit,
  'Grafana': siGrafana,
  'Kali Linux': siKalilinux,
  'Linux': siLinux,
  'Wireshark': siWireshark,
  'Snort': siSnort,
  'Hashcat': siHashcat,
}

// Marks bundled as files; sources and licenses are listed in public/credits.txt
const FILES: Record<string, string> = {
  'AWS WAF': awsWaf,
  'Azure': azure,
  'Checkov': checkov,
  'CloudFront': cloudfront,
  'Ghidra': ghidra,
  'Nmap': nmap,
  'OpenVAS': openvas,
}

// Purpose-based glyphs for capabilities and for tools without an available mark
const GLYPHS: Record<string, LucideIcon> = {
  'Gitleaks': KeyRound,
  'Akto': Webhook,
  'Invicti': ScanSearch,
  'AWS Security Hub': LayoutDashboard,
  'AWS GuardDuty': Siren,
  'SIEM': Activity,
  'SOAR': Workflow,
  'Endpoint Detection': MonitorCheck,
  'Threat Intelligence': Radar,
  'LLM Security': BrainCircuit,
  'AI Agents': Bot,
  'RAG': FileSearch,
  'AI Red Teaming': Swords,
  'angr': Cpu,
  'Nuclei': Atom,
  'sqlmap': Database,
  'ffuf': Search,
  'Amass': Share2,
  'mitmproxy': ArrowLeftRight,
}

// Pale marks (white, yellow, pink) need a dark tile to stay visible
function isPale(hex: string) {
  const [r, g, b] = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16))
  return 0.299 * r + 0.587 * g + 0.114 * b > 160
}

export function ToolLogo({ name }: { name: string }) {
  const icon = BRANDS[name]

  if (icon) {
    return (
      // The tile contrasts with the brand color, which is never altered
      <span className={`flex shrink-0 w-6 h-6 items-center justify-center rounded ${isPale(icon.hex) ? 'bg-black' : 'bg-foreground'}`}>
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill={`#${icon.hex}`} aria-hidden="true">
          <path d={icon.path} />
        </svg>
      </span>
    )
  }

  const file = FILES[name]
  if (file) {
    return (
      <span className={`flex shrink-0 w-6 h-6 items-center justify-center rounded ${name === 'Checkov' ? 'bg-black' : 'bg-foreground'}`}>
        <img src={file} alt="" className="w-5 h-5 object-contain" />
      </span>
    )
  }

  const Glyph = GLYPHS[name] ?? ShieldCheck
  return (
    <span className="flex shrink-0 w-6 h-6 items-center justify-center rounded border border-jarvis/30 text-jarvis">
      <Glyph size={14} aria-hidden="true" />
    </span>
  )
}
