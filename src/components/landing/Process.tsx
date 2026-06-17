import { Search, Layers, Rocket, RefreshCw } from "lucide-react";
const steps = [{
  icon: Search,
  number: "01",
  title: "Identify Opportunity",
  description: "We build or acquire businesses with strong fundamentals and global potential."
}, {
  icon: Layers,
  number: "02",
  title: "Integrate Infrastructure",
  description: "We apply shared AI systems, digital platforms, and operational frameworks."
}, {
  icon: Rocket,
  number: "03",
  title: "Scale & Optimize",
  description: "Data-driven marketing, automation, and capital strategy accelerate growth."
}, {
  icon: RefreshCw,
  number: "04",
  title: "Expand & Reinvest",
  description: "Profits are reinvested to scale existing sectors and enter new global markets."
}];
const Process = () => {
  return <section id="process" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Our Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">
            How We Build Enduring Enterprises
          </h2>
          <p className="text-muted-foreground text-lg">
            A systematic approach to identifying, developing, and scaling world-class businesses.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative max-w-5xl mx-auto">
          {/* Connection Line (Desktop) */}
          

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => <div key={step.number} className="relative animate-fade-in" style={{
            animationDelay: `${index * 0.15}s`
          }}>
                {/* Step Card */}
                <div className="bg-card border border-border/50 rounded-xl p-6 hover:border-primary/30 hover:shadow-lg transition-all duration-300 h-full">
                  {/* Icon & Number */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                      <step.icon className="w-7 h-7 text-primary" />
                    </div>
                    <span className="text-4xl font-bold text-primary/20">
                      {step.number}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow (Mobile/Tablet - except last) */}
                {index < steps.length - 1 && <div className="lg:hidden flex justify-center my-4">
                    <div className="w-0.5 h-8 bg-primary/30" />
                  </div>}
              </div>)}
          </div>
        </div>
      </div>
    </section>;
};
export default Process;