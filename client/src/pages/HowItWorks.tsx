import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Search, Handshake, CheckCircle, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <FileText size={32} />,
      title: "Submit Application",
      description: "Borrowers complete a comprehensive application with business details, financial information, and funding requirements.",
      details: [
        "Business information and structure",
        "Financial statements and projections",
        "Loan amount and intended use",
        "Property details (if applicable)",
        "Personal and business credit information"
      ]
    },
    {
      icon: <Search size={32} />,
      title: "Smart Matching",
      description: "Our algorithm analyzes borrower profiles and matches them with lenders based on criteria, risk appetite, and lending preferences.",
      details: [
        "Automated risk assessment",
        "Lender preference matching",
        "Loan type compatibility",
        "Geographic considerations",
        "Timeline alignment"
      ]
    },
    {
      icon: <Handshake size={32} />,
      title: "Connect & Close",
      description: "Matched parties connect through our secure platform to negotiate terms and complete the lending process efficiently.",
      details: [
        "Secure communication channels",
        "Document sharing and management",
        "Term negotiation tools",
        "Legal documentation support",
        "Closing coordination"
      ]
    }
  ];

  const benefits = [
    {
      title: "For Borrowers",
      items: [
        "Access to multiple lenders",
        "Competitive rate shopping",
        "Faster approval process",
        "Simplified application",
        "Expert guidance"
      ]
    },
    {
      title: "For Lenders",
      items: [
        "Pre-qualified opportunities",
        "Risk assessment tools",
        "Portfolio management",
        "Streamlined underwriting",
        "Market insights"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-vault-bg to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-vault-text mb-6">
            How Vault Finance Works
          </h1>
          <p className="text-xl text-vault-gray max-w-3xl mx-auto">
            Our streamlined process connects qualified borrowers with the right lenders, 
            making commercial lending faster and more efficient than ever before.
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-vault-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow h-full">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-vault-blue rounded-full flex items-center justify-center mb-6 text-white">
                      {step.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-vault-text mb-4">
                      {index + 1}. {step.title}
                    </h3>
                    <p className="text-vault-gray mb-6 leading-relaxed">
                      {step.description}
                    </p>
                    <ul className="space-y-2">
                      {step.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-start">
                          <CheckCircle className="text-vault-success mr-2 mt-1 flex-shrink-0" size={16} />
                          <span className="text-sm text-vault-gray">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="text-vault-blue" size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-4">
              Benefits for Everyone
            </h2>
            <p className="text-xl text-vault-gray">
              Our platform creates value for both borrowers and lenders
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold text-vault-text mb-6">
                    {benefit.title}
                  </h3>
                  <ul className="space-y-4">
                    {benefit.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center">
                        <CheckCircle className="text-vault-success mr-3" size={20} />
                        <span className="text-vault-gray">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-vault-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-4">
              Typical Timeline
            </h2>
            <p className="text-xl text-vault-gray">
              From application to funding in record time
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-vault-blue"></div>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-16 h-16 bg-vault-blue rounded-full flex items-center justify-center text-white font-bold text-lg">
                    1
                  </div>
                  <div className="ml-6">
                    <h4 className="text-lg font-semibold text-vault-text">Day 1: Application Submission</h4>
                    <p className="text-vault-gray">Complete and submit your loan application with all required documentation.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-16 h-16 bg-vault-blue rounded-full flex items-center justify-center text-white font-bold text-lg">
                    2-3
                  </div>
                  <div className="ml-6">
                    <h4 className="text-lg font-semibold text-vault-text">Days 2-3: Initial Matching</h4>
                    <p className="text-vault-gray">Our algorithm identifies and presents initial lender matches based on your profile.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-16 h-16 bg-vault-blue rounded-full flex items-center justify-center text-white font-bold text-lg">
                    4-7
                  </div>
                  <div className="ml-6">
                    <h4 className="text-lg font-semibold text-vault-text">Days 4-7: Lender Review</h4>
                    <p className="text-vault-gray">Matched lenders review your application and express interest.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-16 h-16 bg-vault-success rounded-full flex items-center justify-center text-white font-bold text-lg">
                    14
                  </div>
                  <div className="ml-6">
                    <h4 className="text-lg font-semibold text-vault-text">Day 14: Average Funding</h4>
                    <p className="text-vault-gray">Complete due diligence, finalize terms, and receive funding.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
