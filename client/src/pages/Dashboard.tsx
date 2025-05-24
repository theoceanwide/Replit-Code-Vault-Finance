import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FileText, 
  Users, 
  TrendingUp, 
  Clock, 
  DollarSign, 
  AlertCircle,
  CheckCircle,
  XCircle,
  Plus,
  Eye,
  Building,
  Calendar
} from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();

  const { data: applications, isLoading: applicationsLoading } = useQuery({
    queryKey: ["/api/borrower-applications"],
    enabled: user?.userType === "borrower",
  });

  const { data: lenderProfile, isLoading: profileLoading } = useQuery({
    queryKey: ["/api/lender-profile"],
    enabled: user?.userType === "lender",
  });

  const { data: stats } = useQuery({
    queryKey: ["/api/dashboard-stats"],
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="text-green-500" size={16} />;
      case "rejected":
        return <XCircle className="text-red-500" size={16} />;
      case "matched":
        return <Users className="text-blue-500" size={16} />;
      default:
        return <Clock className="text-yellow-500" size={16} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "matched":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  const renderBorrowerDashboard = () => (
    <div className="space-y-8">
      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-vault-gray mb-1">Active Applications</p>
                <p className="text-2xl font-bold text-vault-text">
                  {applications?.filter((app: any) => app.status === "pending").length || 0}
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
                <p className="text-sm text-vault-gray mb-1">Total Matches</p>
                <p className="text-2xl font-bold text-vault-text">
                  {applications?.filter((app: any) => app.status === "matched").length || 0}
                </p>
              </div>
              <Users className="text-vault-blue" size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-vault-gray mb-1">Funding Requested</p>
                <p className="text-2xl font-bold text-vault-text">
                  ${applications?.reduce((sum: number, app: any) => sum + parseInt(app.loanAmount || 0), 0).toLocaleString() || "0"}
                </p>
              </div>
              <DollarSign className="text-vault-blue" size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-vault-gray mb-1">Success Rate</p>
                <p className="text-2xl font-bold text-vault-text">
                  {applications?.length ? Math.round((applications.filter((app: any) => app.status === "approved").length / applications.length) * 100) : 0}%
                </p>
              </div>
              <TrendingUp className="text-vault-blue" size={24} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Applications Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Your Applications</CardTitle>
          <Link href="/apply">
            <Button className="bg-vault-blue hover:bg-vault-deep">
              <Plus size={16} className="mr-2" />
              New Application
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          {applicationsLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-vault-blue mx-auto"></div>
              <p className="text-vault-gray mt-2">Loading applications...</p>
            </div>
          ) : applications && applications.length > 0 ? (
            <div className="space-y-4">
              {applications.map((app: any) => (
                <div key={app.id} className="border rounded-lg p-4 hover:bg-vault-bg transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <Building size={20} className="text-vault-gray" />
                        <div>
                          <h4 className="font-semibold text-vault-text">{app.businessName}</h4>
                          <p className="text-sm text-vault-gray">
                            ${parseInt(app.loanAmount).toLocaleString()} • {app.loanPurpose}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Badge className={getStatusColor(app.status)}>
                        <div className="flex items-center space-x-1">
                          {getStatusIcon(app.status)}
                          <span className="capitalize">{app.status}</span>
                        </div>
                      </Badge>
                      <div className="text-sm text-vault-gray">
                        <Calendar size={14} className="inline mr-1" />
                        {new Date(app.createdAt).toLocaleDateString()}
                      </div>
                      <Button variant="outline" size="sm">
                        <Eye size={14} className="mr-1" />
                        View
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <FileText size={48} className="mx-auto mb-4 text-vault-gray opacity-50" />
              <h3 className="text-lg font-semibold text-vault-text mb-2">No Applications Yet</h3>
              <p className="text-vault-gray mb-6">
                Submit your first loan application to get started with finding the right lender.
              </p>
              <Link href="/apply">
                <Button className="bg-vault-blue hover:bg-vault-deep">
                  Submit Your First Application
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const renderLenderDashboard = () => (
    <div className="space-y-8">
      {/* Profile Status */}
      {!lenderProfile && (
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <AlertCircle className="text-orange-500" size={24} />
              <div className="flex-1">
                <h3 className="font-semibold text-orange-800">Complete Your Profile</h3>
                <p className="text-orange-700">
                  Finish setting up your lender profile to start receiving loan opportunities.
                </p>
              </div>
              <Link href="/lender-onboarding">
                <Button className="bg-vault-blue hover:bg-vault-deep">
                  Complete Profile
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-vault-gray mb-1">Available Opportunities</p>
                <p className="text-2xl font-bold text-vault-text">0</p>
              </div>
              <FileText className="text-vault-blue" size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-vault-gray mb-1">Active Loans</p>
                <p className="text-2xl font-bold text-vault-text">0</p>
              </div>
              <TrendingUp className="text-vault-blue" size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-vault-gray mb-1">Portfolio Value</p>
                <p className="text-2xl font-bold text-vault-text">$0</p>
              </div>
              <DollarSign className="text-vault-blue" size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-vault-gray mb-1">Approval Rate</p>
                <p className="text-2xl font-bold text-vault-text">--%</p>
              </div>
              <CheckCircle className="text-vault-blue" size={24} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lender Profile Info */}
      {lenderProfile && (
        <Card>
          <CardHeader>
            <CardTitle>Your Lending Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-vault-text mb-4">Institution Details</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-vault-gray">Institution:</span>
                    <span className="font-medium">{lenderProfile.institutionName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-vault-gray">Type:</span>
                    <span className="font-medium">{lenderProfile.institutionType}</span>
                  </div>
                  {lenderProfile.licenseNumber && (
                    <div className="flex justify-between">
                      <span className="text-vault-gray">License:</span>
                      <span className="font-medium">{lenderProfile.licenseNumber}</span>
                    </div>
                  )}
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-vault-text mb-4">Lending Parameters</h4>
                <div className="space-y-2">
                  {lenderProfile.minimumLoanAmount && (
                    <div className="flex justify-between">
                      <span className="text-vault-gray">Min Loan:</span>
                      <span className="font-medium">${parseInt(lenderProfile.minimumLoanAmount).toLocaleString()}</span>
                    </div>
                  )}
                  {lenderProfile.maximumLoanAmount && (
                    <div className="flex justify-between">
                      <span className="text-vault-gray">Max Loan:</span>
                      <span className="font-medium">${parseInt(lenderProfile.maximumLoanAmount).toLocaleString()}</span>
                    </div>
                  )}
                  {lenderProfile.minimumCreditScore && (
                    <div className="flex justify-between">
                      <span className="text-vault-gray">Min Credit:</span>
                      <span className="font-medium">{lenderProfile.minimumCreditScore}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Opportunities */}
      <Card>
        <CardHeader>
          <CardTitle>Loan Opportunities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Users size={48} className="mx-auto mb-4 text-vault-gray opacity-50" />
            <h3 className="text-lg font-semibold text-vault-text mb-2">No Opportunities Available</h3>
            <p className="text-vault-gray">
              {!lenderProfile 
                ? "Complete your profile to start receiving loan opportunities."
                : "New opportunities will appear here as borrowers submit applications that match your criteria."
              }
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-vault-bg">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-vault-text mb-2">
            Dashboard
          </h1>
          <p className="text-vault-gray">
            {user?.userType === "borrower" 
              ? "Manage your loan applications and track progress" 
              : "Review opportunities and manage your lending portfolio"
            }
          </p>
        </div>

        {user?.userType === "borrower" ? renderBorrowerDashboard() : renderLenderDashboard()}

        {/* Platform Stats */}
        {stats && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Platform Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-vault-blue mb-1">
                    ${(parseInt(stats.totalFunding) / 1000000000).toFixed(1)}B+
                  </div>
                  <div className="text-sm text-vault-gray">Total Funding Facilitated</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-vault-blue mb-1">{stats.activeLenders}+</div>
                  <div className="text-sm text-vault-gray">Active Lenders</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-vault-blue mb-1">{stats.successfulDeals}+</div>
                  <div className="text-sm text-vault-gray">Successful Deals</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-vault-blue mb-1">{stats.avgProcessingTime}</div>
                  <div className="text-sm text-vault-gray">Avg. Days to Funding</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      <Footer />
    </div>
  );
}
