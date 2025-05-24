import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Shield, 
  Clock, 
  FileText, 
  Search, 
  Handshake, 
  CheckCircle, 
  University, 
  Building, 
  TrendingUp,
  Users,
  Phone,
  Mail,
  MapPin
} from "lucide-react";

export default function Landing() {
  const { data: stats } = useQuery({
    queryKey: ["/api/dashboard-stats"],
  });

  const faqs = [
    {
      question: "What types of commercial loans are available?",
      answer: "We facilitate various commercial loan types including acquisition financing, refinancing, construction loans, SBA loans, and working capital facilities."
    },
    {
      question: "How long does the matching process take?",
      answer: "Our matching algorithm typically provides initial lender matches within 24-48 hours of a complete application submission."
    },
    {
      question: "What are the fees for using the platform?",
      answer: "There are no upfront fees for borrowers. Lenders pay a subscription fee for platform access and a success fee upon loan closing."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-vault-bg to-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            <div className="lg:col-span-6">
              <h1 className="text-4xl lg:text-6xl font-bold text-vault-text leading-tight mb-6">
                Connect. <span className="text-vault-blue">Fund.</span> Grow.
              </h1>
              <p className="text-xl text-vault-gray mb-8 leading-relaxed">
                The premier marketplace connecting commercial borrowers with institutional lenders. 
                Streamline your commercial lending process with our secure, efficient platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/api/login">
                  <Button className="bg-vault-blue hover:bg-vault-deep text-white px-8 py-4 text-lg font-semibold h-auto">
                    I Need Funding
                  </Button>
                </a>
                <a href="/api/login">
                  <Button variant="outline" className="border-vault-blue text-vault-blue hover:bg-vault-blue hover:text-white px-8 py-4 text-lg font-semibold h-auto border-2">
                    I'm a Lender
                  </Button>
                </a>
              </div>
              <div className="mt-8 flex items-center space-x-6 text-sm text-vault-gray">
                <div className="flex items-center">
                  <Shield className="text-vault-success mr-2" size={16} />
                  <span>Bank-level Security</span>
                </div>
                <div className="flex items-center">
                  <Clock className="text-vault-success mr-2" size={16} />
                  <span>Fast Matching</span>
                </div>
              </div>
            </div>
            <div className="mt-12 lg:mt-0 lg:col-span-6">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Modern commercial office building" 
                className="rounded-2xl shadow-2xl w-full h-auto" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-vault-gray font-medium">Trusted by leading financial institutions and businesses</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60">
            <div className="flex items-center space-x-2">
              <University className="text-2xl text-vault-gray" size={24} />
              <span className="font-semibold text-vault-gray">Major Banks</span>
            </div>
            <div className="flex items-center space-x-2">
              <Building className="text-2xl text-vault-gray" size={24} />
              <span className="font-semibold text-vault-gray">Credit Unions</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="text-2xl text-vault-gray" size={24} />
              <span className="font-semibold text-vault-gray">Private Equity</span>
            </div>
            <div className="flex items-center space-x-2">
              <Handshake className="text-2xl text-vault-gray" size={24} />
              <span className="font-semibold text-vault-gray">SBA Lenders</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-vault-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-4">How Vault Finance Works</h2>
            <p className="text-xl text-vault-gray max-w-3xl mx-auto">
              Our streamlined process connects qualified borrowers with the right lenders, 
              making commercial lending faster and more efficient.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-vault-blue rounded-full flex items-center justify-center mb-6">
                  <FileText className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-vault-text mb-4">1. Submit Application</h3>
                <p className="text-vault-gray leading-relaxed">
                  Borrowers complete a comprehensive application with business details, 
                  financial information, and funding requirements.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-vault-blue rounded-full flex items-center justify-center mb-6">
                  <Search className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-vault-text mb-4">2. Smart Matching</h3>
                <p className="text-vault-gray leading-relaxed">
                  Our algorithm analyzes borrower profiles and matches them with 
                  lenders based on criteria, risk appetite, and lending preferences.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-vault-blue rounded-full flex items-center justify-center mb-6">
                  <Handshake className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-vault-text mb-4">3. Connect & Close</h3>
                <p className="text-vault-gray leading-relaxed">
                  Matched parties connect through our secure platform to negotiate 
                  terms and complete the lending process efficiently.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      {stats && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-4">Trusted Results</h2>
              <p className="text-xl text-vault-gray">Numbers that speak to our platform's effectiveness</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-vault-blue mb-2">
                  ${(parseInt(stats.totalFunding) / 1000000000).toFixed(1)}B+
                </div>
                <div className="text-vault-gray font-medium">Total Funding Facilitated</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-vault-blue mb-2">{stats.activeLenders}+</div>
                <div className="text-vault-gray font-medium">Active Lenders</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-vault-blue mb-2">{stats.successfulDeals}+</div>
                <div className="text-vault-gray font-medium">Successful Deals</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-vault-blue mb-2">{stats.avgProcessingTime}</div>
                <div className="text-vault-gray font-medium">Avg. Days to Funding</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      <section className="py-20 bg-vault-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-vault-gray">Get answers to common questions about our platform</p>
          </div>
          
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-white rounded-xl shadow-sm px-6">
                <AccordionTrigger className="text-lg font-semibold text-vault-text hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-vault-gray pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Footer />
    </div>
  );
}
