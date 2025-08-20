import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Building,
  Upload,
  Users,
  FileText,
  Clock,
  CheckCircle,
  Eye,
  MessageCircle,
  TrendingUp,
  DollarSign
} from "lucide-react";

export default function BorrowerDashboard() {
  const { data: applications } = useQuery({
    queryKey: ["/api/borrower-applications"],
  });

  const { data: matches } = useQuery({
    queryKey: ["/api/borrower/matches"],
  });

  const { data: files } = useQuery({
    queryKey: ["/api/files"],
  });

  const getApplicationStatus = (status: string) => {
    switch (status) {
      case "approved":
        return { color: "bg-green-100 text-green-800", icon: CheckCircle, text: "Approved" };
      case "matched":
        return { color: "bg-blue-100 text-blue-800", icon: Users, text: "Matched" };
      case "pending":
        return { color: "bg-yellow-100 text-yellow-800", icon: Clock, text: "Under Review" };
      default:
        return { color: "bg-gray-100 text-gray-800", icon: FileText, text: "Submitted" };
    }
  };

  const getProgressPercentage = (status: string) => {
    switch (status) {
      case "pending": return 25;
      case "matched": return 75;
      case "approved": return 100;
      default: return 10;
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-vault-text mb-2">Borrower Dashboard</h1>
        <p className="text-vault-gray">Track your funding progress and manage your applications</p>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Active Applications</p>
                <p className="text-2xl font-bold text-vault-text">
                  {applications?.length || 0}
                </p>
              </div>
              <FileText className="text-vault-blue" size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Matched Lenders</p>
                <p className="text-2xl font-bold text-vault-text">
                  {matches?.length || 5}
                </p>
              </div>
              <Users className="text-green-500" size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Documents</p>
                <p className="text-2xl font-bold text-vault-text">
                  {files?.length || 12}
                </p>
              </div>
              <Upload className="text-blue-500" size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Requested Amount</p>
                <p className="text-2xl font-bold text-vault-text">$8.5M</p>
              </div>
              <DollarSign className="text-green-500" size={24} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Funding Progress */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp size={20} />
                  Funding Progress Tracker
                </div>
                <Link href="/borrower-application">
                  <Button size="sm" className="bg-vault-blue hover:bg-vault-deep">
                    New Application
                  </Button>
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {applications?.length > 0 ? (
                <div className="space-y-6">
                  {applications.map((app: any) => {
                    const statusInfo = getApplicationStatus(app.status);
                    const StatusIcon = statusInfo.icon;
                    const progress = getProgressPercentage(app.status);
                    
                    return (
                      <div key={app.id} className="border rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                              <Building size={24} className="text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-lg">{app.businessName}</h3>
                              <p className="text-sm text-vault-gray">{app.businessType}</p>
                            </div>
                          </div>
                          <Badge className={statusInfo.color}>
                            <StatusIcon size={14} className="mr-1" />
                            {statusInfo.text}
                          </Badge>
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-4 mb-4 text-sm">
                          <div>
                            <span className="text-vault-gray">Loan Amount:</span>
                            <span className="font-semibold ml-2">
                              ${parseFloat(app.loanAmount).toLocaleString()}
                            </span>
                          </div>
                          <div>
                            <span className="text-vault-gray">Purpose:</span>
                            <span className="font-semibold ml-2">{app.loanPurpose}</span>
                          </div>
                          <div>
                            <span className="text-vault-gray">Submitted:</span>
                            <span className="font-semibold ml-2">
                              {new Date(app.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>

                        <div className="mb-4">
                          <div className="flex justify-between text-sm mb-2">
                            <span>Application Progress</span>
                            <span className="font-semibold">{progress}%</span>
                          </div>
                          <Progress value={progress} className="h-2" />
                        </div>

                        <div className="flex gap-3">
                          <Button size="sm" variant="outline">
                            <Eye size={16} className="mr-1" />
                            View Details
                          </Button>
                          {app.status === "matched" && (
                            <Button size="sm" className="bg-vault-blue hover:bg-vault-deep">
                              <Users size={16} className="mr-1" />
                              View Matches
                            </Button>
                          )}
                          <Button size="sm" variant="outline">
                            <MessageCircle size={16} className="mr-1" />
                            Messages
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Building size={64} className="mx-auto mb-4 text-gray-300" />
                  <h3 className="text-lg font-semibold mb-2">No Applications Yet</h3>
                  <p className="text-vault-gray mb-6">
                    Start your lending journey by submitting your first application
                  </p>
                  <Link href="/borrower-application">
                    <Button className="bg-vault-blue hover:bg-vault-deep">
                      Submit Application
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Matched Lenders */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users size={20} />
                Matched Lenders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Building size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">First National Bank</p>
                      <p className="text-xs text-vault-gray">Commercial Lending</p>
                    </div>
                  </div>
                  <div className="flex justify-between text-xs text-vault-gray mb-2">
                    <span>Match Score</span>
                    <span className="font-semibold text-green-600">92%</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-vault-blue hover:bg-vault-deep text-xs">
                      View Offer
                    </Button>
                    <Button size="sm" variant="outline" className="text-xs">
                      Contact
                    </Button>
                  </div>
                </div>

                <div className="border rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Building size={20} className="text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Capital Partners</p>
                      <p className="text-xs text-vault-gray">Private Equity</p>
                    </div>
                  </div>
                  <div className="flex justify-between text-xs text-vault-gray mb-2">
                    <span>Match Score</span>
                    <span className="font-semibold text-green-600">87%</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-vault-blue hover:bg-vault-deep text-xs">
                      View Offer
                    </Button>
                    <Button size="sm" variant="outline" className="text-xs">
                      Contact
                    </Button>
                  </div>
                </div>

                <div className="border rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Building size={20} className="text-purple-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Metro Credit Union</p>
                      <p className="text-xs text-vault-gray">Community Lender</p>
                    </div>
                  </div>
                  <div className="flex justify-between text-xs text-vault-gray mb-2">
                    <span>Match Score</span>
                    <span className="font-semibold text-yellow-600">73%</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="text-xs">
                      View Details
                    </Button>
                    <Button size="sm" variant="outline" className="text-xs">
                      Contact
                    </Button>
                  </div>
                </div>
              </div>

              <Button variant="outline" className="w-full mt-4">
                View All Matches
              </Button>
            </CardContent>
          </Card>

          {/* Upload Center */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload size={20} />
                Upload Center
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="text-sm text-vault-gray mb-4">
                  <p>Upload additional documents to strengthen your application</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                    <div className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-green-600" />
                      <span className="text-sm">Financial Statements</span>
                    </div>
                    <span className="text-xs text-green-600">Uploaded</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                    <div className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-green-600" />
                      <span className="text-sm">Tax Returns</span>
                    </div>
                    <span className="text-xs text-green-600">Uploaded</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-yellow-600" />
                      <span className="text-sm">Business Plan</span>
                    </div>
                    <span className="text-xs text-yellow-600">Recommended</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-yellow-600" />
                      <span className="text-sm">Property Appraisal</span>
                    </div>
                    <span className="text-xs text-yellow-600">Recommended</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <Link href="/files">
                  <Button className="w-full bg-vault-blue hover:bg-vault-deep">
                    <Upload size={16} className="mr-2" />
                    Upload Documents
                  </Button>
                </Link>
                <Button variant="outline" className="w-full">
                  <Eye size={16} className="mr-2" />
                  View All Files
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}