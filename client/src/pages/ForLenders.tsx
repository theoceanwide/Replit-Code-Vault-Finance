import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, BarChart3, Shield, Users, TrendingUp, Target, Database, Zap } from "lucide-react";

export default function ForLenders() {
  const benefits = [
    {
      icon: <Target size={24} />,
      title: "Qualified Deal Flow",
      description: "Access a steady pipeline of pre-screened, qualified commercial borrowers that match your lending criteria."
    },
    {
      icon: <BarChart3 size={24} />,
      title: "Advanced Analytics",
      description: "Comprehensive borrower profiles and risk assessment tools for informed lending decisions."
    },
    {
      icon: <Database size={24} />,
      title: "Portfolio Management",
      description: "Integrated tools to track and manage your entire commercial lending portfolio efficiently."
    },
    {
      icon: <Shield size={24} />,
      title: "Risk Mitigation",
      description: "Detailed financial analysis and verification processes to minimize lending risk."
    },
    {
      icon: <Zap size={24} />,
      title: "Streamlined Operations",
      description: "Automated workflows and digital processes reduce operational overhead and processing time."
    },
    {
      icon: <TrendingUp size={24} />,
      title: "Market Insights",
      description: "Access real-time market data and lending trends to optimize your portfolio strategy."
    }
  ];

  const features = [
    {
      title: "Smart Matching Algorithm",
      description: "Our AI-powered system matches borrowers to lenders based on loan type, size, location, and risk profile.",
      items: [
        "Automated borrower-lender matching",
        "Risk-based filtering",
        "Geographic preferences",
        "Loan size optimization"
      ]
    },
    {
      title: "Comprehensive Due Diligence",
      description: "Access detailed borrower information and financial analysis to make informed decisions.",
      items: [
        "Financial statement analysis",
        "Credit history verification",
        "Property valuation reports",
        "Business performance metrics"
      ]
    },
    {
      title: "Digital Workflow Management",
      description: "Streamlined processes from initial review to loan closing with full audit trails.",
      items: [
        "Document management system",
        "Automated status updates",
        "Compliance tracking",
        "Digital signature integration"
      ]
    }
  ];

  const lenderTypes = [
    {
      title: "Community Banks",
      description: "Expand your commercial lending reach beyond your local market",
      benefits: ["Access to national opportunities", "Diversify geographic risk", "Competitive advantage"]
    },
    {
      title: "Credit Unions",
      description: "Grow your business lending portfolio with qualified member and non-member opportunities",
      benefits: ["Business growth opportunities", "Member value creation", "Revenue diversification"]
    },
    {
      title: "Private Lenders",
      description: "Connect with borrowers seeking alternative financing solutions",
      benefits: ["Higher yield opportunities", "Flexible terms", "Direct borrower relationships"]
    },
    {
      title: "Institutional Investors",
      description: "Deploy capital efficiently in the commercial lending market",
      benefits: ["Professional deal sourcing", "Risk-adjusted returns", "Portfolio optimization"]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-vault-bg to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            <div className="lg:col-span-6 lg:order-2">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Financial data analysis on computer screens" 
                className="rounded-2xl shadow-xl w-full h-auto" 
              />
            </div>
            <div className="mt-12 lg:mt-0 lg:col-span-6 lg:order-1">
              <h1 className="text-4xl lg:text-5xl font-bold text-vault-text mb-6">
                Expand Your <span className="text-vault-blue">Lending Portfolio</span> with Confidence
              </h1>
              <p className="text-xl text-vault-gray mb-8 leading-relaxed">
                Expand your lending portfolio with pre-qualified commercial borrowers and 
                sophisticated tools to manage your lending operations efficiently.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/api/login">
                  <Button className="bg-vault-blue hover:bg-vault-deep text-white px-8 py-4 text-lg font-semibold h-auto">
                    Join Our Network
                  </Button>
                </a>
                <Link href="/how-it-works">
                  <Button variant="outline" className="border-vault-blue text-vault-blue hover:bg-vault-blue hover:text-white px-8 py-4 text-lg font-semibold h-auto border-2">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-4">
              Why Lenders Choose Vault Finance
            </h2>
            <p className="text-xl text-vault-gray">
              Powerful tools and qualified opportunities to grow your lending business
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="p-3 bg-vault-blue rounded-lg text-white">
                        {benefit.icon}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-vault-text mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-vault-gray">{benefit.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-vault-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-4">
              Platform Features
            </h2>
            <p className="text-xl text-vault-gray">
              Advanced technology to streamline your lending operations
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-white shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-vault-text mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-vault-gray mb-6">{feature.description}</p>
                  <ul className="space-y-3">
                    {feature.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center">
                        <CheckCircle className="text-vault-success mr-3 flex-shrink-0" size={16} />
                        <span className="text-sm text-vault-gray">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Lender Types Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-4">
              Perfect for All Lender Types
            </h2>
            <p className="text-xl text-vault-gray">
              Whether you're a bank, credit union, or private lender, we have solutions for you
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {lenderTypes.map((type, index) => (
              <Card key={index} className="shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold text-vault-text mb-4">
                    {type.title}
                  </h3>
                  <p className="text-vault-gray mb-6">{type.description}</p>
                  <ul className="space-y-3">
                    {type.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-center">
                        <CheckCircle className="text-vault-success mr-3 flex-shrink-0" size={18} />
                        <span className="text-vault-gray">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-vault-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-6">
            Ready to Join Our Lender Network?
          </h2>
          <p className="text-xl text-vault-gray mb-8">
            Start accessing qualified commercial lending opportunities today. 
            Our team will help you get set up and begin reviewing deals that match your criteria.
          </p>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-vault-blue rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
                  1
                </div>
                <h4 className="font-semibold text-vault-text mb-2">Apply to Join</h4>
                <p className="text-sm text-vault-gray">Complete our lender onboarding process</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-vault-blue rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
                  2
                </div>
                <h4 className="font-semibold text-vault-text mb-2">Set Preferences</h4>
                <p className="text-sm text-vault-gray">Define your lending criteria and preferences</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-vault-success rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
                  ✓
                </div>
                <h4 className="font-semibold text-vault-text mb-2">Start Lending</h4>
                <p className="text-sm text-vault-gray">Begin receiving qualified loan opportunities</p>
              </div>
            </div>
            
            <a href="/api/login">
              <Button className="bg-vault-blue hover:bg-vault-deep text-white px-8 py-4 text-lg font-semibold h-auto">
                Get Started Today
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
