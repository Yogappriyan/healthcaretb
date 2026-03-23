import { motion } from "framer-motion";
import { 
  Stethoscope, 
  ShieldAlert, 
  HeartPulse, 
  Pill,
  AlertTriangle,
  Wind
} from "lucide-react";

interface QuickAction {
  icon: React.ElementType;
  label: string;
  labelTamil: string;
  query: string;
  color: string;
}

const quickActions: QuickAction[] = [
  {
    icon: Stethoscope,
    label: "TB Symptoms",
    labelTamil: "காசநோய் அறிகுறிகள்",
    query: "What are the symptoms of Tuberculosis?",
    color: "bg-primary/10 text-primary hover:bg-primary/20",
  },
  {
    icon: Wind,
    label: "How TB Spreads",
    labelTamil: "காசநோய் பரவும் விதம்",
    query: "How does Tuberculosis spread from person to person?",
    color: "bg-info/10 text-info hover:bg-info/20",
  },
  {
    icon: ShieldAlert,
    label: "TB Risk Factors",
    labelTamil: "ஆபத்து காரணிகள்",
    query: "What are the risk factors for Tuberculosis?",
    color: "bg-warning/10 text-warning hover:bg-warning/20",
  },
  {
    icon: Pill,
    label: "TB Treatment & DOTS",
    labelTamil: "சிகிச்சை & DOTS",
    query: "How is Tuberculosis treated? Tell me about DOTS program.",
    color: "bg-accent/10 text-accent hover:bg-accent/20",
  },
  {
    icon: HeartPulse,
    label: "TB Prevention",
    labelTamil: "காசநோய் தடுப்பு",
    query: "How can I prevent Tuberculosis?",
    color: "bg-success/10 text-success hover:bg-success/20",
  },
  {
    icon: AlertTriangle,
    label: "TB Diagnosis & Testing",
    labelTamil: "பரிசோதனை",
    query: "What tests are used to diagnose Tuberculosis? Where can I get tested in India?",
    color: "bg-destructive/10 text-destructive hover:bg-destructive/20",
  },
];

interface QuickActionsProps {
  onSelect: (query: string) => void;
  disabled?: boolean;
}

export function QuickActions({ onSelect, disabled }: QuickActionsProps) {
  return (
    <div className="px-4 py-6">
      <p className="text-sm text-muted-foreground mb-4 text-center"></p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {quickActions.map((action, index) => (
          <motion.button
            key={action.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelect(action.query)}
            disabled={disabled}
            className={`flex flex-col items-center gap-2 p-4 rounded-xl border border-border transition-all duration-200 ${action.color} disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <action.icon className="w-6 h-6" />
            <div className="text-center">
              <p className="text-xs font-medium">{action.label}</p>
              <p className="text-xs opacity-70">{action.labelTamil}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
