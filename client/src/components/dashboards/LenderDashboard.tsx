import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users,
  DollarSign,
  TrendingUp,
  Clock,
  Eye,
  MessageCircle,
  CheckCircle,
  XCircle,
  AlertCircle,
  Building
} from "lucide-react";

export default function LenderDashboard() {
  const { data: borrowerPipeline } = useQuery({
    queryKey: ["/api/lender/borrower-pipeline"],
  });

  const { data: nextActions } = useQuery({
    queryKey: ["/api/lender/next-actions"],
  });

  const { data: lenderStats } = useQuery({
    queryKey: ["/api/lender/stats"],
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-vault-text mb-2">Lender Dashboard</h1>
        <p className="text-vault-gray">Manage borrower pipeline and lending opportunities</p>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Active Matches</p>
                <p className="text-2xl font-bold text-vault-text">47</p>
              </div>
              <Users className="text-vault-blue" size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Pipeline Value</p>
                <p className="text-2xl font-bold text-vault-text">$127M</p>
              </div>
              <DollarSign className="text-green-500" size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">This Month</p>
                <p className="text-2xl font-bold text-vault-text">$23M</p>
              </div>
              <TrendingUp className="text-green-500" size={24} />
            </div>
            <div className="mt-2 text-sm text-green-600">+18% from last month</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Pending Actions</p>
                <p className="text-2xl font-bold text-orange-600">12</p>
              </div>
              <Clock className="text-orange-500" size={24} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Borrower Pipeline */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users size={20} />
                Borrower Pipeline by Stage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="new" className="space-y-4">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="new">New (23)</TabsTrigger>
                  <TabsTrigger value="review">Review (15)</TabsTrigger>
                  <TabsTrigger value="negotiation">Terms (8)</TabsTrigger>
                  <TabsTrigger value="closing">Closing (3)</TabsTrigger>
                </TabsList>

                <TabsContent value="new" className="space-y-4">
                  <div className="space-y-3">
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Building size={20} className="text-blue-600" />
                          </div>
                          <div>
                            <p className="font-semibold">Metro Shopping Center</p>
                            <p className="text-sm text-vault-gray">Commercial Real Estate</p>
                          </div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">New</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                        <div>
                          <span className="text-vault-gray">Loan Amount:</span>
                          <span className="font-semibold ml-2">$8.5M</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">LTV:</span>
                          <span className="font-semibold ml-2">75%</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Property Type:</span>
                          <span className="font-semibold ml-2">Retail</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Credit Score:</span>
                          <span className="font-semibold ml-2">720</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-vault-blue hover:bg-vault-deep">
                          <Eye size={16} className="mr-1" />
                          View Details
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageCircle size={16} className="mr-1" />
                          Contact
                        </Button>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <Building size={20} className="text-green-600" />
                          </div>
                          <div>
                            <p className="font-semibold">Industrial Warehouse</p>
                            <p className="text-sm text-vault-gray">Manufacturing Facility</p>
                          </div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">New</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                        <div>
                          <span className="text-vault-gray">Loan Amount:</span>
                          <span className="font-semibold ml-2">$12.2M</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">LTV:</span>
                          <span className="font-semibold ml-2">70%</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Property Type:</span>
                          <span className="font-semibold ml-2">Industrial</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Credit Score:</span>
                          <span className="font-semibold ml-2">740</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-vault-blue hover:bg-vault-deep">
                          <Eye size={16} className="mr-1" />
                          View Details
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageCircle size={16} className="mr-1" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="review" className="space-y-4">
                  <div className="space-y-3">
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                            <Building size={20} className="text-yellow-600" />
                          </div>
                          <div>
                            <p className="font-semibold">Office Complex Downtown</p>
                            <p className="text-sm text-vault-gray">Class A Office Building</p>
                          </div>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800">Under Review</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                        <div>
                          <span className="text-vault-gray">Loan Amount:</span>
                          <span className="font-semibold ml-2">$15.7M</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Days in Review:</span>
                          <span className="font-semibold ml-2">5 days</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                          <CheckCircle size={16} className="mr-1" />
                          Approve
                        </Button>
                        <Button size="sm" variant="outline" className="text-red-600 border-red-200">
                          <XCircle size={16} className="mr-1" />
                          Decline
                        </Button>
                        <Button size="sm" variant="outline">
                          <AlertCircle size={16} className="mr-1" />
                          Request Info
                        </Button>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="negotiation" className="space-y-4">
                  <div className="text-center py-8 text-vault-gray">
                    <Building size={48} className="mx-auto mb-4 opacity-50" />
                    <p>8 deals in term negotiation phase</p>
                    <Button className="mt-4 bg-vault-blue hover:bg-vault-deep">
                      View All Negotiations
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="closing" className="space-y-4">
                  <div className="text-center py-8 text-vault-gray">
                    <CheckCircle size={48} className="mx-auto mb-4 opacity-50" />
                    <p>3 deals approaching closing</p>
                    <Button className="mt-4 bg-vault-blue hover:bg-vault-deep">
                      View Closing Pipeline
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Next Actions Widget */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock size={20} />
                Next Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-l-4 border-red-500 pl-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">Response Due</p>
                      <p className="text-xs text-vault-gray">Metro Shopping Center</p>
                    </div>
                    <Badge className="bg-red-100 text-red-800 text-xs">Today</Badge>
                  </div>
                </div>

                <div className="border-l-4 border-orange-500 pl-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">Document Review</p>
                      <p className="text-xs text-vault-gray">Industrial Warehouse</p>
                    </div>
                    <Badge className="bg-orange-100 text-orange-800 text-xs">2 days</Badge>
                  </div>
                </div>

                <div className="border-l-4 border-blue-500 pl-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">Schedule Call</p>
                      <p className="text-xs text-vault-gray">Office Complex</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800 text-xs">3 days</Badge>
                  </div>
                </div>

                <div className="border-l-4 border-green-500 pl-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">Contract Review</p>
                      <p className="text-xs text-vault-gray">Retail Plaza</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800 text-xs">1 week</Badge>
                  </div>
                </div>
              </div>

              <Button className="w-full mt-6 bg-vault-blue hover:bg-vault-deep">
                View All Actions
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle size={20} />
                Recent Messages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm font-semibold">New message from borrower</p>
                  <p className="text-xs text-vault-gray">Metro Shopping Center inquiry</p>
                  <span className="text-xs text-blue-600">2 hours ago</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm font-semibold">Document uploaded</p>
                  <p className="text-xs text-vault-gray">Financial statements received</p>
                  <span className="text-xs text-blue-600">5 hours ago</span>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Messages
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}