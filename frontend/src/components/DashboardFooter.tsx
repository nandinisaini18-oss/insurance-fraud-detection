import { Shield, Github, Twitter, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const DashboardFooter = () => {
  return (
    <footer className="relative border-t border-border/50 mt-12">
      {/* Top gradient line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-[hsl(var(--glow-purple))] flex items-center justify-center">
                <Shield className="w-4.5 h-4.5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground tracking-tight">
                FraudShield<span className="text-primary font-normal">.ai</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mb-4">
              Enterprise-grade insurance fraud detection platform built with advanced
              machine learning models for intelligent risk analysis.
            </p>
            <p className="text-xs text-muted-foreground">
              Team ID: <span className="font-semibold text-foreground">Team 154</span>
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-bold text-foreground mb-4 uppercase tracking-widest">Platform</h4>
            <div className="space-y-2.5">
              {[
                { label: "Dashboard", path: "/" },
                { label: "Predict Claim", path: "/predict" },
                { label: "Region Risk", path:"/region-risk" },
                { label: "Analytics", path: "/analytics" },
                { label: "About", path: "/about" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block text-sm text-muted-foreground/80 hover:text-foreground hover:translate-x-1 transition-all duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-xs font-bold text-foreground mb-4 uppercase tracking-widest">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {["Machine Learning", "Python", "Flask", "React", "Tailwind CSS", "TypeScript"].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg bg-secondary text-xs text-muted-foreground border border-border/50"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border/50 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 FraudShield.ai — Team 154. Built with ♥ for smarter insurance.
          </p>
          <div className="flex items-center gap-3">
            {[Github, Twitter, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 transform hover:scale-110"
              >
                <Icon className="w-4.5 h-4.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default DashboardFooter;
