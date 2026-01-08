import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { 
  ChevronLeft, 
  Home,
  Map,
  Clock,
  Factory,
  Share2,
  Globe,
  Trophy,
  Repeat,
  Shirt,
  DollarSign,
  Code,
  CheckCircle2,
  Layers,
  Package,
  HelpCircle,
  Lock
} from "lucide-react";
import { Button } from "@/components/ui/button";

type VaultSection = 
  | "home"
  | "journey"
  | "operations"
  | "content"
  | "social"
  | "conversion"
  | "tournament"
  | "rewards"
  | "identity"
  | "economics"
  | "tech"
  | "activation"
  | "features"
  | "components"
  | "faq";

interface VaultLayoutProps {
  currentSection: VaultSection;
  children: React.ReactNode;
  fullWidth?: boolean;
}

const sections = [
  { id: "home", label: "Vault Home", icon: Home, route: "/vault" },
  { id: "journey", label: "The Journey", icon: Map, route: "/vault/journey" },
  { id: "operations", label: "Daily Operations", icon: Clock, route: "/vault/operations" },
  { id: "content", label: "Content Factory", icon: Factory, route: "/vault/content" },
  { id: "social", label: "Social Engine", icon: Share2, route: "/vault/social" },
  { id: "conversion", label: "Website Conversion", icon: Globe, route: "/vault/conversion" },
  { id: "tournament", label: "Live Tournaments", icon: Trophy, route: "/vault/tournament" },
  { id: "rewards", label: "Rewards & Growth", icon: Repeat, route: "/vault/rewards" },
  { id: "identity", label: "Identity & Merch", icon: Shirt, route: "/vault/identity" },
  { id: "economics", label: "Economics", icon: DollarSign, route: "/vault/economics" },
  { id: "tech", label: "Tech Architecture", icon: Code, route: "/vault/tech" },
  { id: "activation", label: "Activation Plan", icon: CheckCircle2, route: "/vault/activation" },
  { id: "features", label: "Feature Library", icon: Layers, route: "/vault/features" },
  { id: "components", label: "Component Library", icon: Package, route: "/vault/components" },
  { id: "faq", label: "FAQ", icon: HelpCircle, route: "/vault/faq" }
];

export default function VaultLayout({ currentSection, children, fullWidth = false }: VaultLayoutProps) {
  const [location] = useLocation();
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black">
      <div className="flex">
        <aside className="hidden lg:block fixed left-0 top-0 w-64 h-screen bg-black/50 backdrop-blur-sm border-r border-white/10 pt-20 pb-6 px-4 overflow-y-auto z-40">
          <div className="flex items-center gap-2 px-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center">
              <Lock className="w-4 h-4 text-cyan-400" />
            </div>
            <span className="text-white font-display font-semibold">Partner Vault</span>
          </div>
          
          <nav className="space-y-1">
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive = currentSection === section.id || 
                (section.id === "home" && location === "/vault");
              
              return (
                <Link key={section.id} href={section.route}>
                  <div
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all cursor-pointer ${
                      isActive
                        ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    }`}
                    data-testid={`nav-vault-${section.id}`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm">{section.label}</span>
                  </div>
                </Link>
              );
            })}
          </nav>
          
          <div className="mt-8 pt-6 border-t border-white/10">
            <Link href="/">
              <Button variant="ghost" size="sm" className="w-full justify-start text-white/40 hover:text-white" data-testid="link-back-landing">
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back to Landing
              </Button>
            </Link>
          </div>
        </aside>

        <div className="lg:hidden fixed top-16 left-0 right-0 z-30 bg-black/90 backdrop-blur-sm border-b border-white/10 overflow-x-auto">
          <div className="flex gap-1 p-2 min-w-max">
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive = currentSection === section.id ||
                (section.id === "home" && location === "/vault");
              
              return (
                <Link key={section.id} href={section.route}>
                  <div
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-xs">{section.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <main className={`flex-1 lg:ml-64 ${fullWidth ? 'pt-16 lg:pt-0 pb-0 px-0' : 'pt-32 lg:pt-20 pb-20 px-4 md:px-8'}`}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className={fullWidth ? '' : 'max-w-4xl mx-auto'}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
