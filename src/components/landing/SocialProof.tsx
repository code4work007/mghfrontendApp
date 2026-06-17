import { Users, Handshake, TrendingUp, Award, Quote } from "lucide-react";

const proofPoints = [
  {
    icon: Users,
    text: "Trusted by early-stage founders and growth-stage companies",
  },
  {
    icon: Handshake,
    text: "Strategic partnerships across technology, finance, and real estate",
  },
  {
    icon: TrendingUp,
    text: "Portfolio companies built for scalability and global reach",
  },
  {
    icon: Award,
    text: "Advisors with experience in finance, technology, and operations",
  },
];

const testimonials = [
  {
    quote: "Majestic Global Holdings transformed our operations with their strategic approach. Their AI infrastructure gave us capabilities we couldn't have built in-house.",
    author: "Sarah Chen",
    title: "CEO, TechFlow Solutions",
  },
  {
    quote: "The team's expertise in scaling e-commerce businesses is unmatched. They helped us expand into three new markets within 18 months.",
    author: "Marcus Williams",
    title: "Founder, GlobalRetail Co.",
  },
  {
    quote: "Their disciplined approach to governance and long-term value creation aligns perfectly with our investment philosophy.",
    author: "David Morrison",
    title: "Managing Partner, Evergreen Capital",
  },
];

const caseStudies = [
  {
    title: "E-Commerce Marketplace Expansion",
    metric: "340%",
    description: "Revenue growth in 24 months through AI-driven optimization and market expansion.",
    category: "E-Commerce",
  },
  {
    title: "Commercial Real Estate Portfolio",
    metric: "$12M",
    description: "Assets acquired and developed with sustainable long-term cash flow generation.",
    category: "Real Estate",
  },
  {
    title: "Enterprise Digital Transformation",
    metric: "60%",
    description: "Operational cost reduction through automation and AI implementation.",
    category: "Technology",
  },
];

const SocialProof = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Credibility
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">
            Building Trust Through Excellence
          </h2>
        </div>

        {/* Proof Points Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto mb-20">
          {proofPoints.map((point, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-6 bg-card rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <point.icon className="w-6 h-6 text-primary" />
              </div>
              <p className="text-muted-foreground text-base leading-relaxed">
                {point.text}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-foreground text-center mb-12">
            What Our Partners Say
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg"
              >
                <Quote className="w-8 h-8 text-primary/30 mb-4" />
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-border/50 pt-4">
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Case Studies */}
        <div>
          <h3 className="text-2xl font-bold text-foreground text-center mb-12">
            Results That Speak
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg group"
              >
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                  {study.category}
                </span>
                <h4 className="text-lg font-semibold text-foreground mt-2 mb-4">
                  {study.title}
                </h4>
                <div className="text-4xl font-bold text-primary mb-3 group-hover:scale-105 transition-transform">
                  {study.metric}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {study.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
