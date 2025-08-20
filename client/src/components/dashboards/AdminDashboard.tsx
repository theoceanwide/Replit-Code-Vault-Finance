import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users,
  AlertTriangle,
  Eye,
  UserX,
  CheckCircle,
  XCircle,
  Shield,
  Settings
} from "lucide-react";

export default function AdminDashboard() {
  const { data: userManagement } = useQuery({
    queryKey: ["/api/admin/users"],
  });

  const { data: flaggedAccounts } = useQuery({
    queryKey: ["/api/admin/flagged-accounts"],
  });

  const { data: pendingReviews } = useQuery({
    queryKey: ["/api/admin/pending-reviews"],
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-vault-text mb-2">Admin Dashboard</h1>
        <p className="text-vault-gray">User management and account oversight</p>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Total Users</p>
                <p className="text-2xl font-bold text-vault-text">2,847</p>
              </div>
              <Users className="text-vault-blue" size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Flagged Accounts</p>
                <p className="text-2xl font-bold text-red-600">23</p>
              </div>
              <AlertTriangle className="text-red-500" size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Pending Reviews</p>
                <p className="text-2xl font-bold text-yellow-600">156</p>
              </div>
              <Eye className="text-yellow-500" size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Active Today</p>
                <p className="text-2xl font-bold text-green-600">1,247</p>
              </div>
              <CheckCircle className="text-green-500" size={24} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="flagged">Flagged Accounts</TabsTrigger>
          <TabsTrigger value="reviews">Pending Reviews</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users size={20} />
                  Recent User Activity
                </div>
                <Button size="sm" className="bg-vault-blue hover:bg-vault-deep">
                  <Settings size={16} className="mr-2" />
                  Manage Users
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold">Sarah Johnson</p>
                      <p className="text-sm text-vault-gray">sarah.johnson@company.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className="bg-green-100 text-green-800">Lender</Badge>
                    <Badge className="bg-blue-100 text-blue-800">Active</Badge>
                    <Button size="sm" variant="outline">View</Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Users size={20} className="text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold">Michael Chen</p>
                      <p className="text-sm text-vault-gray">m.chen@realtygroup.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className="bg-purple-100 text-purple-800">Borrower</Badge>
                    <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                    <Button size="sm" variant="outline">Review</Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                      <Users size={20} className="text-orange-600" />
                    </div>
                    <div>
                      <p className="font-semibold">David Rodriguez</p>
                      <p className="text-sm text-vault-gray">drodriguez@broker.net</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className="bg-blue-100 text-blue-800">Broker</Badge>
                    <Badge className="bg-green-100 text-green-800">Verified</Badge>
                    <Button size="sm" variant="outline">View</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="flagged" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle size={20} className="text-red-500" />
                Flagged Accounts Requiring Attention
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-l-4 border-red-500 pl-4 py-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-red-700">Multiple Failed Login Attempts</p>
                      <p className="text-sm text-vault-gray">User: john.doe@suspicious.com</p>
                      <p className="text-xs text-vault-gray">IP: 192.168.1.100 • Last attempt: 2 hours ago</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="text-red-600 border-red-200">
                        <UserX size={16} className="mr-1" />
                        Suspend
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye size={16} className="mr-1" />
                        Investigate
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="border-l-4 border-orange-500 pl-4 py-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-orange-700">Unusual Transaction Pattern</p>
                      <p className="text-sm text-vault-gray">User: broker@fastloans.biz</p>
                      <p className="text-xs text-vault-gray">50 applications in 24 hours • High-volume activity</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="text-orange-600 border-orange-200">
                        <Shield size={16} className="mr-1" />
                        Review
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye size={16} className="mr-1" />
                        Details
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="border-l-4 border-yellow-500 pl-4 py-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-yellow-700">Incomplete KYC Documentation</p>
                      <p className="text-sm text-vault-gray">User: lender@bigbank.co</p>
                      <p className="text-xs text-vault-gray">Missing: Business license verification</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="text-yellow-600 border-yellow-200">
                        <AlertTriangle size={16} className="mr-1" />
                        Remind
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye size={16} className="mr-1" />
                        View
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye size={20} />
                Accounts Pending Review
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold">Premium Lending Corp</p>
                      <p className="text-sm text-vault-gray">New lender registration</p>
                      <p className="text-xs text-vault-gray">Submitted: 3 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle size={16} className="mr-1" />
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-200">
                      <XCircle size={16} className="mr-1" />
                      Reject
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Users size={20} className="text-purple-600" />
                    </div>
                    <div>
                      <p className="font-semibold">Metro Construction LLC</p>
                      <p className="text-sm text-vault-gray">Loan application verification</p>
                      <p className="text-xs text-vault-gray">Amount: $5.2M • Type: Construction</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline">
                      <Eye size={16} className="mr-1" />
                      Review
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                      <Users size={20} className="text-orange-600" />
                    </div>
                    <div>
                      <p className="font-semibold">FastTrack Brokers</p>
                      <p className="text-sm text-vault-gray">Broker license verification</p>
                      <p className="text-xs text-vault-gray">Documentation uploaded</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle size={16} className="mr-1" />
                      Verify
                    </Button>
                    <Button size="sm" variant="outline">
                      <Eye size={16} className="mr-1" />
                      Details
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}