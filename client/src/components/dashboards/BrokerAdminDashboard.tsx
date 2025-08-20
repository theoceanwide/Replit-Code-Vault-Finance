import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users,
  BarChart3,
  DollarSign,
  TrendingUp,
  UserCheck,
  Activity,
  Settings,
  Award,
  Target,
  Clock
} from "lucide-react";

export default function BrokerAdminDashboard() {
  const { data: teamActivity } = useQuery({
    queryKey: ["/api/broker-admin/team-activity"],
  });

  const { data: brokerPipeline } = useQuery({
    queryKey: ["/api/broker-admin/broker-pipeline"],
  });

  const { data: assignments } = useQuery({
    queryKey: ["/api/broker-admin/assignments"],
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-vault-text mb-2">Broker Admin Dashboard</h1>
        <p className="text-vault-gray">Team dashboard with broker activity and performance metrics</p>
      </div>

      {/* Team Overview Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Active Brokers</p>
                <p className="text-2xl font-bold text-vault-text">23</p>
              </div>
              <Users className="text-vault-blue" size={24} />
            </div>
            <div className="mt-2 text-sm text-green-600">+2 this month</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Team Pipeline</p>
                <p className="text-2xl font-bold text-vault-text">$184M</p>
              </div>
              <DollarSign className="text-green-500" size={24} />
            </div>
            <div className="mt-2 text-sm text-green-600">+15% from last month</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">This Month</p>
                <p className="text-2xl font-bold text-vault-text">$31M</p>
              </div>
              <TrendingUp className="text-green-500" size={24} />
            </div>
            <div className="mt-2 text-sm text-green-600">127% of target</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Avg Response Time</p>
                <p className="text-2xl font-bold text-vault-text">2.4h</p>
              </div>
              <Clock className="text-blue-500" size={24} />
            </div>
            <div className="mt-2 text-sm text-green-600">-0.6h improvement</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Team Activity Summary */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity size={20} />
                  Team Activity Summary
                </div>
                <Button size="sm" className="bg-vault-blue hover:bg-vault-deep">
                  <Settings size={16} className="mr-2" />
                  Manage Team
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="performance" className="space-y-4">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="performance">Performance</TabsTrigger>
                  <TabsTrigger value="activity">Activity</TabsTrigger>
                  <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
                </TabsList>

                <TabsContent value="performance" className="space-y-4">
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <Award size={20} className="text-green-600" />
                          </div>
                          <div>
                            <p className="font-semibold">Sarah Martinez</p>
                            <p className="text-sm text-vault-gray">Senior Broker</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Top Performer</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-vault-gray">This Month:</span>
                          <span className="font-semibold ml-2">$8.2M</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Active Deals:</span>
                          <span className="font-semibold ml-2">12</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Success Rate:</span>
                          <span className="font-semibold ml-2">78%</span>
                        </div>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Users size={20} className="text-blue-600" />
                          </div>
                          <div>
                            <p className="font-semibold">Michael Chen</p>
                            <p className="text-sm text-vault-gray">Broker</p>
                          </div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">High Volume</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-vault-gray">This Month:</span>
                          <span className="font-semibold ml-2">$5.7M</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Active Deals:</span>
                          <span className="font-semibold ml-2">18</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Success Rate:</span>
                          <span className="font-semibold ml-2">65%</span>
                        </div>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                            <Users size={20} className="text-yellow-600" />
                          </div>
                          <div>
                            <p className="font-semibold">Jennifer Wu</p>
                            <p className="text-sm text-vault-gray">Junior Broker</p>
                          </div>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800">Developing</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-vault-gray">This Month:</span>
                          <span className="font-semibold ml-2">$2.1M</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Active Deals:</span>
                          <span className="font-semibold ml-2">7</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Success Rate:</span>
                          <span className="font-semibold ml-2">45%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="activity" className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Daily Activity</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span>New Inquiries</span>
                            <span className="font-semibold">47</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Client Calls</span>
                            <span className="font-semibold">128</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Lender Meetings</span>
                            <span className="font-semibold">23</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Applications Submitted</span>
                            <span className="font-semibold">15</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Response Metrics</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span>Avg Response Time</span>
                            <span className="font-semibold">2.4 hours</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Same Day Response</span>
                            <span className="font-semibold">89%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Client Satisfaction</span>
                            <span className="font-semibold">4.7/5</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Follow-up Rate</span>
                            <span className="font-semibold">94%</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="pipeline" className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Pipeline by Stage</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span>Initial Contact</span>
                            <span className="font-semibold">67 deals</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Qualification</span>
                            <span className="font-semibold">34 deals</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Lender Matching</span>
                            <span className="font-semibold">18 deals</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Closing</span>
                            <span className="font-semibold">8 deals</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Deal Size Distribution</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span>Under $1M</span>
                            <span className="font-semibold">23 deals</span>
                          </div>
                          <div className="flex justify-between">
                            <span>$1M - $5M</span>
                            <span className="font-semibold">45 deals</span>
                          </div>
                          <div className="flex justify-between">
                            <span>$5M - $10M</span>
                            <span className="font-semibold">31 deals</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Over $10M</span>
                            <span className="font-semibold">14 deals</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Team Targets */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target size={20} />
                Monthly Targets
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Volume Target</span>
                    <span className="font-semibold">127%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: "100%" }}></div>
                  </div>
                  <p className="text-xs text-vault-gray mt-1">$31M of $24M target</p>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Deal Count</span>
                    <span className="font-semibold">89%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: "89%" }}></div>
                  </div>
                  <p className="text-xs text-vault-gray mt-1">67 of 75 deals</p>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>New Clients</span>
                    <span className="font-semibold">112%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: "100%" }}></div>
                  </div>
                  <p className="text-xs text-vault-gray mt-1">45 of 40 new clients</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignments */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCheck size={20} />
                Recent Assignments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="border-l-4 border-blue-500 pl-4">
                  <div>
                    <p className="font-semibold text-sm">TechStart Review</p>
                    <p className="text-xs text-vault-gray">Assigned to: Sarah Martinez</p>
                    <p className="text-xs text-vault-gray">Due: Today</p>
                  </div>
                </div>

                <div className="border-l-4 border-green-500 pl-4">
                  <div>
                    <p className="font-semibold text-sm">GreenBuild Qualification</p>
                    <p className="text-xs text-vault-gray">Assigned to: Michael Chen</p>
                    <p className="text-xs text-vault-gray">Due: Tomorrow</p>
                  </div>
                </div>

                <div className="border-l-4 border-orange-500 pl-4">
                  <div>
                    <p className="font-semibold text-sm">Metro Plaza Follow-up</p>
                    <p className="text-xs text-vault-gray">Assigned to: Jennifer Wu</p>
                    <p className="text-xs text-vault-gray">Due: This week</p>
                  </div>
                </div>
              </div>

              <Button variant="outline" className="w-full mt-4">
                View All Assignments
              </Button>
            </CardContent>
          </Card>

          {/* Performance Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 size={20} />
                Performance Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm font-semibold text-green-800">Target Exceeded</p>
                  <p className="text-xs text-green-700">Team volume 127% of monthly target</p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-sm font-semibold text-yellow-800">Training Needed</p>
                  <p className="text-xs text-yellow-700">Jennifer Wu - 45% success rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}