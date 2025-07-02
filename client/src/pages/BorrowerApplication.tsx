import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertBorrowerApplicationSchema } from "@shared/schema";
import { z } from "zod";
import { FileText, DollarSign, Building, MapPin, Calendar, User, Upload, Phone } from "lucide-react";
import FileUpload from "@/components/FileUpload";

const applicationSchema = insertBorrowerApplicationSchema.extend({
  loanAmount: z.string().min(1, "Loan amount is required"),
  annualRevenue: z.string().min(1, "Annual revenue is required"),
});

type ApplicationFormData = z.infer<typeof applicationSchema>;

export default function BorrowerApplication() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;

  const form = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      businessName: "",
      businessType: "",
      yearsInBusiness: 0,
      annualRevenue: "",
      loanAmount: "",
      loanPurpose: "",
      propertyType: "",
      propertyAddress: "",
      creditScore: undefined,
      businessDescription: "",
    },
  });

  const applicationMutation = useMutation({
    mutationFn: (data: ApplicationFormData) => {
      const formattedData = {
        ...data,
        loanAmount: data.loanAmount,
        annualRevenue: data.annualRevenue,
      };
      return apiRequest("POST", "/api/borrower-applications", formattedData);
    },
    onSuccess: () => {
      toast({
        title: "Application submitted successfully!",
        description: "We'll review your application and get back to you within 24-48 hours.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/borrower-applications"] });
      setLocation("/dashboard");
    },
    onError: (error: any) => {
      toast({
        title: "Error submitting application",
        description: error.message || "Please check your information and try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ApplicationFormData) => {
    applicationMutation.mutate(data);
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const businessTypes = [
    "Corporation",
    "LLC",
    "Partnership",
    "Sole Proprietorship",
    "S-Corporation",
    "Non-Profit",
    "Other"
  ];

  const loanPurposes = [
    "Acquisition",
    "Refinance",
    "Construction",
    "Renovation",
    "Working Capital",
    "Equipment Purchase",
    "Expansion",
    "Other"
  ];

  const propertyTypes = [
    "Office Building",
    "Retail Space",
    "Industrial/Warehouse",
    "Multi-Family",
    "Mixed-Use",
    "Land",
    "Special Purpose",
    "Other"
  ];

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Building className="text-vault-blue mx-auto mb-4" size={48} />
              <h3 className="text-2xl font-semibold text-vault-text mb-2">Business Information</h3>
              <p className="text-vault-gray">Tell us about your business</p>
            </div>

            <FormField
              control={form.control}
              name="businessName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Business Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your business name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="businessType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Business Type *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select business type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {businessTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="yearsInBusiness"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Years in Business *</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      placeholder="0"
                      {...field}
                      onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="businessDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Business Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe your business, industry, and operations"
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <DollarSign className="text-vault-blue mx-auto mb-4" size={48} />
              <h3 className="text-2xl font-semibold text-vault-text mb-2">Financial Information</h3>
              <p className="text-vault-gray">Share your financial details</p>
            </div>

            <FormField
              control={form.control}
              name="annualRevenue"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Annual Revenue *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="1000000"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="creditScore"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Personal Credit Score</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="300"
                      max="850"
                      placeholder="700"
                      {...field}
                      onChange={(e) => field.onChange(parseInt(e.target.value) || undefined)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <FileText className="text-vault-blue mx-auto mb-4" size={48} />
              <h3 className="text-2xl font-semibold text-vault-text mb-2">Loan Details</h3>
              <p className="text-vault-gray">Specify your funding requirements</p>
            </div>

            <FormField
              control={form.control}
              name="loanAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Requested Loan Amount *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="500000"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="loanPurpose"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Loan Purpose *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select loan purpose" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {loanPurposes.map((purpose) => (
                        <SelectItem key={purpose} value={purpose}>
                          {purpose}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <MapPin className="text-vault-blue mx-auto mb-4" size={48} />
              <h3 className="text-2xl font-semibold text-vault-text mb-2">Property Information</h3>
              <p className="text-vault-gray">Tell us about the property (if applicable)</p>
            </div>

            <FormField
              control={form.control}
              name="propertyType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Property Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select property type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {propertyTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="propertyAddress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Property Address</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter the full property address"
                      rows={3}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Upload className="text-vault-blue mx-auto mb-4" size={48} />
              <h3 className="text-2xl font-semibold text-vault-text mb-2">Document Upload</h3>
              <p className="text-vault-gray">Upload supporting documents to strengthen your application</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h4 className="font-semibold text-blue-900 mb-2">Recommended Documents:</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Financial statements (last 2 years)</li>
                <li>• Tax returns (business and personal)</li>
                <li>• Bank statements (last 3-6 months)</li>
                <li>• Business licenses and permits</li>
                <li>• Property appraisals or purchase agreements</li>
                <li>• Business plan or executive summary</li>
              </ul>
            </div>

            <FileUpload 
              category="financial_document"
              onUploadComplete={(file) => {
                toast({
                  title: "Document uploaded",
                  description: `${file.fileName} has been added to your application`,
                });
              }}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-vault-bg">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-vault-text mb-2">
            Commercial Loan Application
          </h1>
          <p className="text-vault-gray">
            Complete your application to get matched with qualified lenders
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {Array.from({ length: totalSteps }, (_, i) => (
              <div
                key={i}
                className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-semibold ${
                  i + 1 <= currentStep
                    ? "bg-vault-blue text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {i + 1}
              </div>
            ))}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-vault-blue h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="text-center">
              Step {currentStep} of {totalSteps}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                {renderStep()}

                <div className="flex justify-between mt-8">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                  >
                    Previous
                  </Button>

                  {currentStep < totalSteps ? (
                    <Button
                      type="button"
                      onClick={nextStep}
                      className="bg-vault-blue hover:bg-vault-deep"
                    >
                      Next
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      disabled={applicationMutation.isPending}
                      className="bg-vault-blue hover:bg-vault-deep"
                    >
                      {applicationMutation.isPending ? "Submitting..." : "Submit Application"}
                    </Button>
                  )}
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Help Section */}
        <div className="mt-8 text-center">
          <p className="text-vault-gray mb-4">
            Need help with your application?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" className="border-vault-blue text-vault-blue hover:bg-vault-blue hover:text-white">
              <Phone className="mr-2" size={16} />
              Call Support
            </Button>
            <Button variant="outline" className="border-vault-blue text-vault-blue hover:bg-vault-blue hover:text-white">
              <FileText className="mr-2" size={16} />
              View Requirements
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
