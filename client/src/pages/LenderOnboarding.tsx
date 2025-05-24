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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertLenderProfileSchema } from "@shared/schema";
import { z } from "zod";
import { Building, DollarSign, Target, CheckCircle, University, Banknote } from "lucide-react";

const lenderSchema = insertLenderProfileSchema.extend({
  minimumLoanAmount: z.string().optional(),
  maximumLoanAmount: z.string().optional(),
  maxLtv: z.string().optional(),
  preferredLoanTypes: z.array(z.string()).default([]),
  preferredPropertyTypes: z.array(z.string()).default([]),
});

type LenderFormData = z.infer<typeof lenderSchema>;

export default function LenderOnboarding() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  const form = useForm<LenderFormData>({
    resolver: zodResolver(lenderSchema),
    defaultValues: {
      institutionName: "",
      institutionType: "",
      licenseNumber: "",
      minimumLoanAmount: "",
      maximumLoanAmount: "",
      preferredLoanTypes: [],
      preferredPropertyTypes: [],
      minimumCreditScore: undefined,
      maxLtv: "",
    },
  });

  const lenderMutation = useMutation({
    mutationFn: (data: LenderFormData) => {
      const formattedData = {
        ...data,
        minimumLoanAmount: data.minimumLoanAmount || undefined,
        maximumLoanAmount: data.maximumLoanAmount || undefined,
        maxLtv: data.maxLtv || undefined,
      };
      return apiRequest("POST", "/api/lender-profile", formattedData);
    },
    onSuccess: () => {
      toast({
        title: "Profile created successfully!",
        description: "You can now start reviewing loan opportunities.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/lender-profile"] });
      setLocation("/dashboard");
    },
    onError: (error: any) => {
      toast({
        title: "Error creating profile",
        description: error.message || "Please check your information and try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: LenderFormData) => {
    lenderMutation.mutate(data);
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

  const institutionTypes = [
    "Commercial Bank",
    "Community Bank",
    "Credit Union",
    "CDFI",
    "Private Lender",
    "SBA Preferred Lender",
    "Hard Money Lender",
    "Investment Fund",
    "Family Office",
    "Other"
  ];

  const loanTypes = [
    "Acquisition Financing",
    "Refinancing",
    "Construction Loans",
    "Bridge Loans",
    "SBA Loans",
    "Equipment Financing",
    "Working Capital",
    "Mezzanine Financing"
  ];

  const propertyTypes = [
    "Office Building",
    "Retail Space",
    "Industrial/Warehouse",
    "Multi-Family",
    "Mixed-Use",
    "Hotel/Hospitality",
    "Healthcare Facilities",
    "Self-Storage",
    "Land Development",
    "Special Purpose"
  ];

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <University className="text-vault-blue mx-auto mb-4" size={48} />
              <h3 className="text-2xl font-semibold text-vault-text mb-2">Institution Information</h3>
              <p className="text-vault-gray">Tell us about your lending institution</p>
            </div>

            <FormField
              control={form.control}
              name="institutionName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Institution Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your institution name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="institutionType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Institution Type *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select institution type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {institutionTypes.map((type) => (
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
              name="licenseNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>License Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your NMLS or state license number" {...field} />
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
              <h3 className="text-2xl font-semibold text-vault-text mb-2">Lending Parameters</h3>
              <p className="text-vault-gray">Define your lending criteria</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="minimumLoanAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Minimum Loan Amount</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="100000"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="maximumLoanAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Maximum Loan Amount</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="10000000"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="minimumCreditScore"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Minimum Credit Score</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="300"
                        max="850"
                        placeholder="650"
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value) || undefined)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="maxLtv"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Maximum LTV (%)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="80"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Target className="text-vault-blue mx-auto mb-4" size={48} />
              <h3 className="text-2xl font-semibold text-vault-text mb-2">Preferences</h3>
              <p className="text-vault-gray">Select your preferred loan and property types</p>
            </div>

            <FormField
              control={form.control}
              name="preferredLoanTypes"
              render={() => (
                <FormItem>
                  <FormLabel>Preferred Loan Types</FormLabel>
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    {loanTypes.map((type) => (
                      <FormField
                        key={type}
                        control={form.control}
                        name="preferredLoanTypes"
                        render={({ field }) => (
                          <FormItem
                            key={type}
                            className="flex flex-row items-start space-x-3 space-y-0"
                          >
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(type)}
                                onCheckedChange={(checked) => {
                                  return checked
                                    ? field.onChange([...field.value, type])
                                    : field.onChange(
                                        field.value?.filter((value) => value !== type)
                                      );
                                }}
                              />
                            </FormControl>
                            <FormLabel className="text-sm font-normal">
                              {type}
                            </FormLabel>
                          </FormItem>
                        )}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="preferredPropertyTypes"
              render={() => (
                <FormItem>
                  <FormLabel>Preferred Property Types</FormLabel>
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    {propertyTypes.map((type) => (
                      <FormField
                        key={type}
                        control={form.control}
                        name="preferredPropertyTypes"
                        render={({ field }) => (
                          <FormItem
                            key={type}
                            className="flex flex-row items-start space-x-3 space-y-0"
                          >
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(type)}
                                onCheckedChange={(checked) => {
                                  return checked
                                    ? field.onChange([...field.value, type])
                                    : field.onChange(
                                        field.value?.filter((value) => value !== type)
                                      );
                                }}
                              />
                            </FormControl>
                            <FormLabel className="text-sm font-normal">
                              {type}
                            </FormLabel>
                          </FormItem>
                        )}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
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
            Lender Onboarding
          </h1>
          <p className="text-vault-gray">
            Complete your profile to start receiving qualified loan opportunities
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
                      disabled={lenderMutation.isPending}
                      className="bg-vault-blue hover:bg-vault-deep"
                    >
                      {lenderMutation.isPending ? "Creating Profile..." : "Complete Setup"}
                    </Button>
                  )}
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Benefits Reminder */}
        <div className="mt-8">
          <Card className="bg-blue-50 border-vault-blue">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-vault-text mb-4">
                Benefits of Joining Vault Finance
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="flex items-center">
                  <CheckCircle className="text-vault-success mr-2 flex-shrink-0" size={20} />
                  <span className="text-sm text-vault-gray">Pre-qualified borrowers</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-vault-success mr-2 flex-shrink-0" size={20} />
                  <span className="text-sm text-vault-gray">Automated matching</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-vault-success mr-2 flex-shrink-0" size={20} />
                  <span className="text-sm text-vault-gray">Portfolio management tools</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
