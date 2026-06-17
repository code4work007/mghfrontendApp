import { CheckCircle } from "lucide-react";
const principles = ["Centralized AI and digital infrastructure", "Enterprise-grade operational efficiency", "Long-term value creation strategy", "Disciplined governance framework"];
const About = () => {
  return <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-3">
              Why Majestic Global Holdings
            </h2>
          </div>

          {/* Content */}
          <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
            <p className="animate-fade-in">
              Majestic Global Holdings was built with the foundational philosophy that defines 
              enduring global institutions: diversified operations, centralized leadership, and 
              a long-term commitment to value creation.
            </p>

            <p className="animate-fade-in" style={{
            animationDelay: "0.1s"
          }}>We solve a critical challenge faced by modern businesses <span className="text-foreground font-medium">scaling efficiently in a fragmented, high-cost environment</span>. Many companies lack access to enterprise-grade technology, data intelligence, and coordinated execution.
            </p>

            <p className="animate-fade-in" style={{
            animationDelay: "0.2s"
          }}>
              By centralizing AI engineering, digital infrastructure, analytics, and governance 
              across our portfolio, we enable each business to operate with institutional-level 
              efficiency and resilience.
            </p>

            <div className="bg-muted/50 border border-border rounded-xl p-8 my-10 animate-fade-in" style={{
            animationDelay: "0.3s"
          }}>
              <p className="text-foreground font-medium mb-6">
                Our approach modernizes a proven holding-company model for the digital economy:
              </p>
              <ul className="space-y-4">
                {principles.map((principle, index) => <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{principle}</span>
                  </li>)}
              </ul>
            </div>

            <p className="animate-fade-in" style={{
            animationDelay: "0.4s"
          }}>
              With a long-term outlook, we are structured to responsibly expand into future 
              industries and build a 
              <span className="text-foreground font-medium">
                {" "}global enterprise designed to endure for generations
              </span>
              .
            </p>
          </div>
        </div>
      </div>
    </section>;
};
export default About;