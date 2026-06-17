import { Button } from "@/components/ui/button";
import { Calendar, Handshake } from "lucide-react";
import { calButtonProps } from "@/lib/cal";
const CTA = () => {
  return <section id="cta" className="py-24 bg-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--background)) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />
      </div>

      {/* Accent Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-background mb-6 animate-fade-in">
            Ready to build, scale, or partner with a{" "}
            <span className="text-accent">global enterprise</span>?
          </h2>

          <p className="text-background/70 text-lg mb-10 animate-fade-in" style={{
          animationDelay: "0.1s"
        }}>Whether you're exploring investment opportunities, seeking strategic partnerships, or looking to scale your business with institutional support we're ready to connect.</p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{
          animationDelay: "0.2s"
        }}>
            <Button size="lg" {...calButtonProps} className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg">
              <Calendar className="mr-2 h-5 w-5" />
              Schedule a Consultation
            </Button>
            <Button size="lg" variant="outline" asChild className="border-background/30 bg-transparent hover:bg-background/10 text-background font-semibold px-8 py-6 text-lg">
              <a href="mailto:info@majesticgh.com?subject=Partnership%20Inquiry">
                <Handshake className="mr-2 h-5 w-5" />
                Partner With Us
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>;
};
export default CTA;