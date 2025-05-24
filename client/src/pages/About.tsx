import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Users, Target, TrendingUp, Award, Globe } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: <Shield size={32} />,
      title: "Security & Trust",
      description: "We maintain the highest standards of security and compliance to protect our users' sensitive financial information."
    },
    {
      icon: <Users size={32} />,
      title: "Partnership",
      description: "We believe in building long-term relationships with both borrowers and lenders based on mutual success."
    },
    {
      icon: <Target size={32} />,
      title: "Precision",
      description: "Our matching algorithm ensures borrowers connect with the most suitable lenders for their specific needs."
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Innovation",
      description: "We continuously evolve our platform with cutting-edge technology to improve the lending experience."
    }
  ];

  const team = [
    {
      name: "Sarah Chen",
      role: "Chief Executive Officer",
      bio: "Former VP at Goldman Sachs with 15+ years in commercial finance. Led digital transformation initiatives at major financial institutions.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b29c?ixlib=rb-4.0.3&w=400&h=400&fit=crop"
    },
    {
      name: "Michael Rodriguez",
      role: "Chief Technology Officer",
      bio: "Previously CTO at fintech unicorn. Expert in AI/ML applications for financial services with 20+ patents in algorithmic trading.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&w=400&h=400&fit=crop"
    },
    {
      name: "Jennifer Park",
      role: "Head of Lending Operations",
      bio: "25-year veteran of commercial lending at major banks. Specialized in SBA lending and commercial real estate finance.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&w=400&h=400&fit=crop"
    }
  ];

  const milestones = [
    {
      year: "2019",
      title: "Company Founded",
      description: "Vault Finance was established with a vision to modernize commercial lending."
    },
    {
      year: "2020",
      title: "Platform Launch",
      description: "Launched our MVP with 50 initial lender partners and achieved first loan closings."
    },
    {
      year: "2021",
      title: "Series A Funding",
      description: "Raised $25M Series A to expand platform capabilities and market reach."
    },
    {
      year: "2022",
      title: "National Expansion",
      description: "Expanded to all 50 states with 500+ active lenders on the platform."
    },
    {
      year: "2023",
      title: "$1B+ Facilitated",
      description: "Surpassed $1 billion in total loan volume facilitated through our platform."
    },
    {
      year: "2024",
      title: "Market Leader",
      description: "Became the leading commercial lending marketplace with advanced AI matching."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-vault-bg to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-vault-text mb-6">
            About Vault Finance
          </h1>
          <p className="text-xl text-vault-gray max-w-3xl mx-auto leading-relaxed">
            We're transforming commercial lending by connecting borrowers and lenders 
            through innovative technology, creating a more efficient and transparent marketplace.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            <div className="lg:col-span-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-6">
                Our Mission
              </h2>
              <p className="text-xl text-vault-gray mb-6 leading-relaxed">
                To democratize access to commercial capital by creating a transparent, 
                efficient marketplace that connects borrowers with the right lenders.
              </p>
              <p className="text-vault-gray leading-relaxed mb-8">
                The traditional commercial lending process is often opaque, time-consuming, and 
                inefficient. We believe that by leveraging technology and data, we can create 
                better outcomes for both borrowers seeking capital and lenders looking for 
                quality investment opportunities.
              </p>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold text-vault-blue mb-1">$2.8B+</div>
                  <div className="text-sm text-vault-gray">Loans Facilitated</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-vault-blue mb-1">500+</div>
                  <div className="text-sm text-vault-gray">Lender Partners</div>
                </div>
              </div>
            </div>
            <div className="mt-12 lg:mt-0 lg:col-span-6">
              <img 
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Modern office space representing innovation" 
                className="rounded-2xl shadow-xl w-full h-auto" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-vault-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-4">
              Our Values
            </h2>
            <p className="text-xl text-vault-gray">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="bg-white shadow-lg text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-vault-blue rounded-full flex items-center justify-center text-white mx-auto mb-6">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-vault-text mb-4">
                    {value.title}
                  </h3>
                  <p className="text-vault-gray leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-vault-gray">
              Experienced leaders from finance and technology
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="shadow-lg">
                <CardContent className="p-8 text-center">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-6 object-cover"
                  />
                  <h3 className="text-xl font-semibold text-vault-text mb-2">
                    {member.name}
                  </h3>
                  <div className="text-vault-blue font-medium mb-4">
                    {member.role}
                  </div>
                  <p className="text-vault-gray text-sm leading-relaxed">
                    {member.bio}
                  </p>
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
              Our Journey
            </h2>
            <p className="text-xl text-vault-gray">
              Key milestones in our growth and evolution
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-vault-blue"></div>
              
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-16 h-16 bg-vault-blue rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {milestone.year}
                    </div>
                    <div className="ml-8">
                      <h4 className="text-xl font-semibold text-vault-text mb-2">
                        {milestone.title}
                      </h4>
                      <p className="text-vault-gray leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recognition Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-4">
              Recognition & Certifications
            </h2>
            <p className="text-xl text-vault-gray">
              Trusted by industry leaders and regulatory bodies
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 items-center justify-items-center">
            <div className="text-center">
              <Award className="text-vault-blue mx-auto mb-4" size={48} />
              <div className="font-semibold text-vault-text">SOC 2 Type II</div>
              <div className="text-sm text-vault-gray">Certified</div>
            </div>
            <div className="text-center">
              <Shield className="text-vault-blue mx-auto mb-4" size={48} />
              <div className="font-semibold text-vault-text">256-bit SSL</div>
              <div className="text-sm text-vault-gray">Encryption</div>
            </div>
            <div className="text-center">
              <Globe className="text-vault-blue mx-auto mb-4" size={48} />
              <div className="font-semibold text-vault-text">NMLS</div>
              <div className="text-sm text-vault-gray">Registered</div>
            </div>
            <div className="text-center">
              <TrendingUp className="text-vault-blue mx-auto mb-4" size={48} />
              <div className="font-semibold text-vault-text">Top 10</div>
              <div className="text-sm text-vault-gray">Fintech 2024</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
