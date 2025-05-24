import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Users, TrendingUp, Plus } from "lucide-react";

export default function Home() {
  const { user } = useAuth();
  
  const { data: applications } = useQuery({
    queryKey: ["/api/borrower-applications"],
    enabled: user?.userType === "borrower",
  });

  const { data: lenderProfile } = useQuery({
    queryKey: ["/api/lender-profile"],
    enabled: user?.userType === "lender",
  });

  return (
    <div className="min-h-screen bg-vault-bg">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-vault-text mb-2">
            Welcome back, {user?.firstName || "User"}!
          </h1>
          <p className="text-vault-gray">
            {user?.userType === "borrower" 
              ? "Manage your loan applications and track matches" 
              : "Review loan opportunities and manage your lending portfolio"
            }
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-vault-blue rounded-lg">
                  <FileText className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-vault-text">
                    {user?.userType === "borrower" ? "New Application" : "Review Applications"}
                  </h3>
                  <p className="text-sm text-vault-gray">
                    {user?.userType === "borrower" 
                      ? "Start a new loan application" 
                      : "Review pending loan applications"
                    }
                  </p>
                </div>
              </div>
              <Link href={user?.userType === "borrower" ? "/apply" : "/dashboard"}>
                <Button className="w-full mt-4 bg-vault-blue hover:bg-vault-deep">
                  {user?.userType === "borrower" ? "Apply Now" : "View Applications"}
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-vault-success rounded-lg">
                  <Users className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-vault-text">Matches</h3>
                  <p className="text-sm text-vault-gray">
                    View your current matches
                  </p>
                </div>
              </div>
              <Link href="/dashboard">
                <Button variant="outline" className="w-full mt-4 border-vault-blue text-vault-blue hover:bg-vault-blue hover:text-white">
                  View Matches
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-vault-gray rounded-lg">
                  <TrendingUp className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-vault-text">Analytics</h3>
                  <p className="text-sm text-vault-gray">
                    View performance metrics
                  </p>
                </div>
              </div>
              <Link href="/dashboard">
                <Button variant="outline" className="w-full mt-4">
                  View Analytics
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Recent Applications
                {user?.userType === "borrower" && (
                  <Link href="/apply">
                    <Button size="sm" className="bg-vault-blue hover:bg-vault-deep">
                      <Plus size={16} className="mr-1" />
                      New
                    </Button>
                  </Link>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {user?.userType === "borrower" && applications ? (
                applications.length > 0 ? (
                  <div className="space-y-3">
                    {applications.slice(0, 3).map((app: any) => (
                      <div key={app.id} className="flex items-center justify-between p-3 bg-vault-bg rounded-lg">
                        <div>
                          <div className="font-medium text-vault-text">{app.businessName}</div>
                          <div className="text-sm text-vault-gray">
                            ${parseInt(app.loanAmount).toLocaleString()} • {app.status}
                          </div>
                        </div>
                        <div className="text-xs text-vault-gray">
                          {new Date(app.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-vault-gray">
                    <FileText size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No applications yet</p>
                    <Link href="/apply">
                      <Button className="mt-4 bg-vault-blue hover:bg-vault-deep">
                        Submit Your First Application
                      </Button>
                    </Link>
                  </div>
                )
              ) : (
                <div className="text-center py-8 text-vault-gray">
                  <FileText size={48} className="mx-auto mb-4 opacity-50" />
                  <p>No recent applications</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Account Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-vault-gray">Account Type:</span>
                  <span className="font-medium text-vault-text capitalize">
                    {user?.userType}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-vault-gray">Email:</span>
                  <span className="font-medium text-vault-text">{user?.email}</span>
                </div>
                {user?.companyName && (
                  <div className="flex justify-between">
                    <span className="text-vault-gray">Company:</span>
                    <span className="font-medium text-vault-text">{user.companyName}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-vault-gray">Member Since:</span>
                  <span className="font-medium text-vault-text">
                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Recently"}
                  </span>
                </div>
              </div>
              
              {user?.userType === "lender" && !lenderProfile && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800 mb-3">
                    Complete your lender profile to start receiving loan opportunities.
                  </p>
                  <Link href="/lender-onboarding">
                    <Button size="sm" className="bg-vault-blue hover:bg-vault-deep">
                      Complete Profile
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
