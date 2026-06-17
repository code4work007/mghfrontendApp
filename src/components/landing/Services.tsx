import { ShoppingCart, Building2, Cpu } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
const services = [{
  icon: ShoppingCart,
  title: "E-Commerce Marketplace",
  description: "A global digital marketplace connecting consumers to innovative products, premium goods, and essential services—powered by AI optimization, data-driven marketing, and scalable supply chain systems."
}, {
  icon: Building2,
  title: "Real Estate",
  description: "Strategic acquisition, development, and management of residential and commercial real estate assets designed to generate long-term cash flow, appreciation, and community impact."
}, {
  icon: Cpu,
  title: "Technology Consulting & AI Solutions",
  description: "End-to-end consulting services that help businesses automate operations, implement AI-driven tools, optimize digital infrastructure, and scale efficiently in a modern economy."
}];
const Services = () => {
  return <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Our Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">
            Diversified Operations, Unified Excellence
          </h2>
          <p className="text-muted-foreground text-lg">We build and scale businesses across three core sectors, each powered by shared infrastructure and institutional grade execution.</p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => <Card key={service.title} className="group bg-card border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 animate-fade-in" style={{
          animationDelay: `${index * 0.1}s`
        }}>
              <CardHeader className="pb-4">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl font-semibold text-foreground">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>)}
        </div>
      </div>
    </section>;
};
export default Services;