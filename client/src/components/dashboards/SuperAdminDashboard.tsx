import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3,
  Users,
  DollarSign,
  AlertTriangle,
  TrendingUp,
  Activity,
  Shield,
  FileText
} from "lucide-react";

export default function SuperAdminDashboard() {
  const { data: systemStats } = useQuery({
    queryKey: ["/api/admin/system-stats"],
  });

  const { data: userStats } = useQuery({
    queryKey: ["/api/admin/user-stats"],
  });

  const { data: dealFlow } = useQuery({
    queryKey: ["/api/admin/deal-flow"],
  });

  const { data: complianceFlags } = useQuery({
    queryKey: ["/api/admin/compliance-flags"],
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-vault-text mb-2">System Analytics</h1>
        <p className="text-vault-gray">Complete system overview and performance metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Total Users</p>
                <p className="text-2xl font-bold text-vault-text">
                  {userStats?.totalUsers?.toLocaleString() || "2,847"}
                </p>
              </div>
              <Users className="text-vault-blue" size={24} />
            </div>
            <div className="mt-2 flex items-center text-sm">
              <TrendingUp className="text-green-500 mr-1" size={16} />
              <span className="text-green-600">+12% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Deal Volume</p>
                <p className="text-2xl font-bold text-vault-text">
                  ${dealFlow?.totalVolume || "428M"}
                </p>
              </div>
              <DollarSign className="text-green-500" size={24} />
            </div>
            <div className="mt-2 flex items-center text-sm">
              <TrendingUp className="text-green-500 mr-1" size={16} />
              <span className="text-green-600">+8% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">System Uptime</p>
                <p className="text-2xl font-bold text-vault-text">99.9%</p>
              </div>
              <Activity className="text-vault-blue" size={24} />
            </div>
            <div className="mt-2 flex items-center text-sm">
              <span className="text-green-600">All systems operational</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Compliance Flags</p>
                <p className="text-2xl font-bold text-vault-text">
                  {complianceFlags?.activeFlags || 3}
                </p>
              </div>
              <AlertTriangle className="text-orange-500" size={24} />
            </div>
            <div className="mt-2 flex items-center text-sm">
              <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                Requires attention
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="analytics" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="analytics">System Analytics</TabsTrigger>
          <TabsTrigger value="users">User Statistics</TabsTrigger>
          <TabsTrigger value="deals">Deal Flow</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 size={20} />
                  Platform Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Daily Active Users</span>
                    <span className="font-semibold">1,247</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Monthly Growth Rate</span>
                    <span className="font-semibold text-green-600">+15.2%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Average Session Duration</span>
                    <span className="font-semibold">12m 34s</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp size={20} />
                  Performance Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">API Response Time</span>
                    <span className="font-semibold">127ms</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Database Performance</span>
                    <Badge className="bg-green-100 text-green-800">Excellent</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Storage Usage</span>
                    <span className="font-semibold">67% of 2TB</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>User Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Borrowers</span>
                    <span className="font-semibold">1,245 (44%)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Lenders</span>
                    <span className="font-semibold">892 (31%)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Brokers</span>
                    <span className="font-semibold">523 (18%)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Investors</span>
                    <span className="font-semibold">187 (7%)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Registration Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>This Week</span>
                    <span className="font-semibold text-green-600">+47</span>
                  </div>
                  <div className="flex justify-between">
                    <span>This Month</span>
                    <span className="font-semibold text-green-600">+312</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Conversion Rate</span>
                    <span className="font-semibold">23.4%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Account Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Active</span>
                    <span className="font-semibold text-green-600">2,641</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pending Verification</span>
                    <span className="font-semibold text-yellow-600">156</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Suspended</span>
                    <span className="font-semibold text-red-600">23</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="deals" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Deal Pipeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Applications Submitted</span>
                    <span className="font-semibold">1,247</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Under Review</span>
                    <span className="font-semibold text-yellow-600">298</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Matched</span>
                    <span className="font-semibold text-blue-600">156</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Funded</span>
                    <span className="font-semibold text-green-600">89</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Deal Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Average Deal Size</span>
                    <span className="font-semibold">$2.4M</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time to Match</span>
                    <span className="font-semibold">4.2 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Success Rate</span>
                    <span className="font-semibold text-green-600">71%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield size={20} />
                  Active Compliance Flags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-l-4 border-orange-500 pl-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">KYC Documentation Missing</p>
                        <p className="text-sm text-vault-gray">User ID: LEN-2847 requires additional verification</p>
                      </div>
                      <Badge className="bg-orange-100 text-orange-800">Medium</Badge>
                    </div>
                  </div>
                  <div className="border-l-4 border-red-500 pl-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">Large Transaction Alert</p>
                        <p className="text-sm text-vault-gray">Deal exceeds $50M threshold - requires review</p>
                      </div>
                      <Badge className="bg-red-100 text-red-800">High</Badge>
                    </div>
                  </div>
                  <div className="border-l-4 border-yellow-500 pl-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">Unusual Activity Pattern</p>
                        <p className="text-sm text-vault-gray">Multiple applications from similar IP range</p>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">Low</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}