import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users,
  Building,
  Plus,
  Clock,
  CheckSquare,
  Phone,
  Mail,
  FileText,
  Link as LinkIcon,
  ArrowRight
} from "lucide-react";

export default function BrokerDashboard() {
  const { data: borrowerIntake } = useQuery({
    queryKey: ["/api/broker/borrower-intake"],
  });

  const { data: lenderConnections } = useQuery({
    queryKey: ["/api/broker/lender-connections"],
  });

  const { data: tasks } = useQuery({
    queryKey: ["/api/broker/tasks"],
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-vault-text mb-2">Broker Dashboard</h1>
        <p className="text-vault-gray">Manage borrower intake and lender connections</p>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Active Clients</p>
                <p className="text-2xl font-bold text-vault-text">34</p>
              </div>
              <Users className="text-vault-blue" size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Lender Network</p>
                <p className="text-2xl font-bold text-vault-text">127</p>
              </div>
              <Building className="text-green-500" size={24} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">This Month</p>
                <p className="text-2xl font-bold text-vault-text">$42M</p>
              </div>
              <FileText className="text-green-500" size={24} />
            </div>
            <div className="mt-2 text-sm text-green-600">+23% from last month</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Open Tasks</p>
                <p className="text-2xl font-bold text-orange-600">18</p>
              </div>
              <Clock className="text-orange-500" size={24} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Borrower Intake */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users size={20} />
                  Borrower Intake Pipeline
                </div>
                <Button size="sm" className="bg-vault-blue hover:bg-vault-deep">
                  <Plus size={16} className="mr-2" />
                  New Client
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="new" className="space-y-4">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="new">New (12)</TabsTrigger>
                  <TabsTrigger value="qualifying">Qualifying (8)</TabsTrigger>
                  <TabsTrigger value="matched">Matched (10)</TabsTrigger>
                  <TabsTrigger value="closed">Closed (4)</TabsTrigger>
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
                            <p className="font-semibold">TechStart Innovations</p>
                            <p className="text-sm text-vault-gray">Software Development</p>
                          </div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">New Inquiry</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                        <div>
                          <span className="text-vault-gray">Requested Amount:</span>
                          <span className="font-semibold ml-2">$2.5M</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Purpose:</span>
                          <span className="font-semibold ml-2">Working Capital</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Industry:</span>
                          <span className="font-semibold ml-2">Technology</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Inquiry Date:</span>
                          <span className="font-semibold ml-2">Today</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-vault-blue hover:bg-vault-deep">
                          <Phone size={16} className="mr-1" />
                          Schedule Call
                        </Button>
                        <Button size="sm" variant="outline">
                          <Mail size={16} className="mr-1" />
                          Send Info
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
                            <p className="font-semibold">GreenBuild Construction</p>
                            <p className="text-sm text-vault-gray">Construction & Development</p>
                          </div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">New Inquiry</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                        <div>
                          <span className="text-vault-gray">Requested Amount:</span>
                          <span className="font-semibold ml-2">$15M</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Purpose:</span>
                          <span className="font-semibold ml-2">Construction</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Project Type:</span>
                          <span className="font-semibold ml-2">Mixed-Use</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Inquiry Date:</span>
                          <span className="font-semibold ml-2">Yesterday</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-vault-blue hover:bg-vault-deep">
                          <Phone size={16} className="mr-1" />
                          Schedule Call
                        </Button>
                        <Button size="sm" variant="outline">
                          <FileText size={16} className="mr-1" />
                          Request Docs
                        </Button>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="qualifying" className="space-y-4">
                  <div className="text-center py-8 text-vault-gray">
                    <CheckSquare size={48} className="mx-auto mb-4 opacity-50" />
                    <p>8 clients in qualification process</p>
                    <Button className="mt-4 bg-vault-blue hover:bg-vault-deep">
                      View Qualification Pipeline
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="matched" className="space-y-4">
                  <div className="text-center py-8 text-vault-gray">
                    <LinkIcon size={48} className="mx-auto mb-4 opacity-50" />
                    <p>10 clients matched with lenders</p>
                    <Button className="mt-4 bg-vault-blue hover:bg-vault-deep">
                      View Active Matches
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="closed" className="space-y-4">
                  <div className="text-center py-8 text-vault-gray">
                    <CheckSquare size={48} className="mx-auto mb-4 opacity-50" />
                    <p>4 deals closed this month</p>
                    <Button className="mt-4 bg-vault-blue hover:bg-vault-deep">
                      View Closed Deals
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Lender Connections */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building size={20} />
                Top Lender Connections
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-semibold text-sm">First National Bank</p>
                    <p className="text-xs text-vault-gray">12 active deals</p>
                  </div>
                  <Button size="sm" variant="outline">
                    <ArrowRight size={14} />
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-semibold text-sm">Capital Partners</p>
                    <p className="text-xs text-vault-gray">8 active deals</p>
                  </div>
                  <Button size="sm" variant="outline">
                    <ArrowRight size={14} />
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-semibold text-sm">Metro Credit Union</p>
                    <p className="text-xs text-vault-gray">5 active deals</p>
                  </div>
                  <Button size="sm" variant="outline">
                    <ArrowRight size={14} />
                  </Button>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Lenders
              </Button>
            </CardContent>
          </Card>

          {/* Tasks List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckSquare size={20} />
                Today's Tasks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="border-l-4 border-red-500 pl-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">Call TechStart</p>
                      <p className="text-xs text-vault-gray">Initial qualification call</p>
                    </div>
                    <Badge className="bg-red-100 text-red-800 text-xs">Urgent</Badge>
                  </div>
                </div>

                <div className="border-l-4 border-orange-500 pl-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">Review GreenBuild docs</p>
                      <p className="text-xs text-vault-gray">Financial statements</p>
                    </div>
                    <Badge className="bg-orange-100 text-orange-800 text-xs">Today</Badge>
                  </div>
                </div>

                <div className="border-l-4 border-blue-500 pl-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">Lender presentation</p>
                      <p className="text-xs text-vault-gray">Prepare deal summary</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800 text-xs">Tomorrow</Badge>
                  </div>
                </div>

                <div className="border-l-4 border-green-500 pl-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">Follow up emails</p>
                      <p className="text-xs text-vault-gray">3 pending responses</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800 text-xs">This week</Badge>
                  </div>
                </div>
              </div>

              <Button className="w-full mt-6 bg-vault-blue hover:bg-vault-deep">
                View All Tasks
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}