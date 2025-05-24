import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, DollarSign, Clock, Users, TrendingUp, FileText, Shield } from "lucide-react";

export default function ForBorrowers() {
  const benefits = [
    {
      icon: <Users size={24} />,
      title: "Multiple Lender Options",
      description: "Get matched with multiple qualified lenders to compare terms and find the best fit for your business needs."
    },
    {
      icon: <Clock size={24} />,
      title: "Streamlined Process",
      description: "Simplified application and document management reduce time to funding from months to weeks."
    },
    {
      icon: <DollarSign size={24} />,
      title: "Competitive Rates",
      description: "Access competitive interest rates and favorable terms through our extensive lender network."
    },
    {
      icon: <TrendingUp size={24} />,
      title: "Growth Financing",
      description: "Secure funding for expansion, acquisition, refinancing, or working capital needs."
    },
    {
      icon: <FileText size={24} />,
      title: "Expert Guidance",
      description: "Receive professional support throughout the application and closing process."
    },
    {
      icon: <Shield size={24} />,
      title: "Secure Platform",
      description: "Bank-level security protects your sensitive financial information throughout the process."
    }
  ];

  const loanTypes = [
    {
      title: "Acquisition Financing",
      description: "Purchase commercial real estate or business assets",
      features: ["Up to 80% LTV", "Competitive rates", "Flexible terms"]
    },
    {
      title: "Refinancing",
      description: "Refinance existing commercial loans for better terms",
      features: ["Lower rates", "Cash-out options", "Debt consolidation"]
    },
    {
      title: "Construction Loans",
      description: "Finance new construction or major renovations",
      features: ["Interest-only payments", "Flexible draw schedule", "Convert to permanent"]
    },
    {
      title: "SBA Loans",
      description: "Government-backed loans with favorable terms",
      features: ["Lower down payments", "Longer terms", "Fixed rates available"]
    },
    {
      title: "Working Capital",
      description: "Short-term financing for operational needs",
      features: ["Quick approval", "Flexible repayment", "No collateral options"]
    },
    {
      title: "Equipment Financing",
      description: "Purchase or lease business equipment",
      features: ["Equipment as collateral", "Tax benefits", "Flexible structures"]
    }
  ];

  const requirements = [
    "Business operating for at least 2 years",
    "Annual revenue of $250,000 or more",
    "Personal credit score of 650+",
    "Debt service coverage ratio of 1.25x",
    "Down payment of 10-25% (varies by loan type)",
    "Complete financial statements"
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-vault-bg to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            <div className="lg:col-span-6">
              <h1 className="text-4xl lg:text-5xl font-bold text-vault-text mb-6">
                Secure <span className="text-vault-blue">Commercial Funding</span> with Confidence
              </h1>
              <p className="text-xl text-vault-gray mb-8 leading-relaxed">
                Access a network of qualified lenders and secure funding for your commercial projects 
                with competitive terms and faster approval processes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/api/login">
                  <Button className="bg-vault-blue hover:bg-vault-deep text-white px-8 py-4 text-lg font-semibold h-auto">
                    Start Your Application
                  </Button>
                </a>
                <Link href="/how-it-works">
                  <Button variant="outline" className="border-vault-blue text-vault-blue hover:bg-vault-blue hover:text-white px-8 py-4 text-lg font-semibold h-auto border-2">
                    Learn How It Works
                  </Button>
                </Link>
              </div>
            </div>
            <div className="mt-12 lg:mt-0 lg:col-span-6">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Business professionals in a meeting discussing finance" 
                className="rounded-2xl shadow-xl w-full h-auto" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-4">
              Why Choose Vault Finance?
            </h2>
            <p className="text-xl text-vault-gray">
              Experience the advantages of our modern lending marketplace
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

      {/* Loan Types Section */}
      <section className="py-20 bg-vault-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-4">
              Commercial Loan Types
            </h2>
            <p className="text-xl text-vault-gray">
              Find the right financing solution for your business needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loanTypes.map((loan, index) => (
              <Card key={index} className="bg-white shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-vault-text mb-3">
                    {loan.title}
                  </h3>
                  <p className="text-vault-gray mb-4">{loan.description}</p>
                  <ul className="space-y-2">
                    {loan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <CheckCircle className="text-vault-success mr-2 flex-shrink-0" size={16} />
                        <span className="text-vault-gray">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            <div className="lg:col-span-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-6">
                Basic Requirements
              </h2>
              <p className="text-xl text-vault-gray mb-8">
                Meet these general criteria to qualify for commercial financing through our platform.
              </p>
              
              <div className="space-y-4">
                {requirements.map((requirement, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="text-vault-success mr-3 mt-1 flex-shrink-0" size={20} />
                    <span className="text-vault-gray">{requirement}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8">
                <p className="text-sm text-vault-gray mb-4">
                  * Requirements may vary by lender and loan type. Our team will help you understand specific requirements for your situation.
                </p>
                <a href="/api/login">
                  <Button className="bg-vault-blue hover:bg-vault-deep text-white px-8 py-4 text-lg font-semibold h-auto">
                    Check Your Eligibility
                  </Button>
                </a>
              </div>
            </div>
            <div className="mt-12 lg:mt-0 lg:col-span-6">
              <Card className="bg-vault-bg">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold text-vault-text mb-6">
                    Ready to Get Started?
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-vault-blue rounded-full flex items-center justify-center text-white text-sm font-bold mr-4">
                        1
                      </div>
                      <span className="text-vault-gray">Complete our online application</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-vault-blue rounded-full flex items-center justify-center text-white text-sm font-bold mr-4">
                        2
                      </div>
                      <span className="text-vault-gray">Get matched with qualified lenders</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-vault-blue rounded-full flex items-center justify-center text-white text-sm font-bold mr-4">
                        3
                      </div>
                      <span className="text-vault-gray">Compare offers and choose the best terms</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-vault-success rounded-full flex items-center justify-center text-white text-sm font-bold mr-4">
                        ✓
                      </div>
                      <span className="text-vault-gray">Close and receive funding</span>
                    </div>
                  </div>
                  <a href="/api/login">
                    <Button className="w-full mt-6 bg-vault-blue hover:bg-vault-deep text-white">
                      Start Application
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
