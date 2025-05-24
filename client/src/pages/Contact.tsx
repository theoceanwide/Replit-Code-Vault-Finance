import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    interest: "",
    message: ""
  });

  const contactMutation = useMutation({
    mutationFn: (data: typeof formData) => 
      apiRequest("POST", "/api/contact", data),
    onSuccess: () => {
      toast({
        title: "Message sent!",
        description: "Thank you for contacting us. We'll get back to you soon.",
      });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        interest: "",
        message: ""
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate(formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-vault-bg to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-vault-text mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-vault-gray max-w-3xl mx-auto">
            Ready to transform your commercial lending experience? 
            Contact our team to learn how Vault Finance can help.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-vault-text mb-6">
                Let's Start a Conversation
              </h2>
              <p className="text-xl text-vault-gray mb-8">
                Whether you're a borrower seeking funding or a lender looking to expand 
                your portfolio, we're here to help you succeed.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Phone className="text-vault-blue" size={24} />
                  </div>
                  <div className="ml-4">
                    <div className="text-lg font-semibold text-vault-text">Phone</div>
                    <div className="text-vault-gray">1-800-VAULT-FI (1-800-828-5834)</div>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Mail className="text-vault-blue" size={24} />
                  </div>
                  <div className="ml-4">
                    <div className="text-lg font-semibold text-vault-text">Email</div>
                    <div className="text-vault-gray">hello@vaultfinance.io</div>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <MapPin className="text-vault-blue" size={24} />
                  </div>
                  <div className="ml-4">
                    <div className="text-lg font-semibold text-vault-text">Address</div>
                    <div className="text-vault-gray">123 Financial District<br />New York, NY 10004</div>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Clock className="text-vault-blue" size={24} />
                  </div>
                  <div className="ml-4">
                    <div className="text-lg font-semibold text-vault-text">Business Hours</div>
                    <div className="text-vault-gray">Monday - Friday: 9:00 AM - 6:00 PM EST</div>
                  </div>
                </div>
              </div>

              {/* Quick Facts */}
              <div className="mt-12 grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-vault-bg rounded-lg">
                  <div className="text-2xl font-bold text-vault-blue mb-1">&lt;24h</div>
                  <div className="text-sm text-vault-gray">Response Time</div>
                </div>
                <div className="text-center p-4 bg-vault-bg rounded-lg">
                  <div className="text-2xl font-bold text-vault-blue mb-1">24/7</div>
                  <div className="text-sm text-vault-gray">Platform Access</div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 lg:mt-0 lg:col-span-6">
              <Card className="shadow-xl">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold text-vault-text mb-6">
                    Send us a Message
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="firstName" className="text-sm font-semibold text-vault-text">
                          First Name *
                        </Label>
                        <Input
                          id="firstName"
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={(e) => handleInputChange("firstName", e.target.value)}
                          className="mt-2"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="text-sm font-semibold text-vault-text">
                          Last Name *
                        </Label>
                        <Input
                          id="lastName"
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={(e) => handleInputChange("lastName", e.target.value)}
                          className="mt-2"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="email" className="text-sm font-semibold text-vault-text">
                        Email *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className="mt-2"
                        placeholder="john@company.com"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="company" className="text-sm font-semibold text-vault-text">
                        Company
                      </Label>
                      <Input
                        id="company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => handleInputChange("company", e.target.value)}
                        className="mt-2"
                        placeholder="Company Name"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="interest" className="text-sm font-semibold text-vault-text">
                        I'm interested in *
                      </Label>
                      <Select value={formData.interest} onValueChange={(value) => handleInputChange("interest", value)}>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select an option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="borrowing">Commercial Borrowing</SelectItem>
                          <SelectItem value="lending">Joining as a Lender</SelectItem>
                          <SelectItem value="partnership">Partnership Opportunities</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label htmlFor="message" className="text-sm font-semibold text-vault-text">
                        Message *
                      </Label>
                      <Textarea
                        id="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        className="mt-2"
                        placeholder="Tell us about your commercial lending needs..."
                      />
                    </div>
                    
                    <Button
                      type="submit"
                      disabled={contactMutation.isPending}
                      className="w-full bg-vault-blue hover:bg-vault-deep text-white py-3 font-semibold"
                    >
                      {contactMutation.isPending ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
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
