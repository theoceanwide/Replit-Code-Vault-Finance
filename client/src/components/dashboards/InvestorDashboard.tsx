import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp,
  DollarSign,
  Building,
  BarChart3,
  Eye,
  PieChart,
  Target,
  Calendar,
  Briefcase,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

export default function InvestorDashboard() {
  const { data: dealFlow } = useQuery({
    queryKey: ["/api/investor/deal-flow"],
  });

  const { data: portfolio } = useQuery({
    queryKey: ["/api/investor/portfolio"],
  });

  const { data: opportunities } = useQuery({
    queryKey: ["/api/investor/opportunities"],
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-vault-text mb-2">Investor Dashboard</h1>
        <p className="text-vault-gray">Deal flow analysis and portfolio management</p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Portfolio Value</p>
                <p className="text-2xl font-bold text-vault-text">$127M</p>
              </div>
              <Briefcase className="text-vault-blue" size={24} />
            </div>
            <div className="mt-2 flex items-center text-sm">
              <ArrowUpRight className="text-green-500 mr-1" size={16} />
              <span className="text-green-600">+8.4% this quarter</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">Active Investments</p>
                <p className="text-2xl font-bold text-vault-text">23</p>
              </div>
              <Building className="text-green-500" size={24} />
            </div>
            <div className="mt-2 flex items-center text-sm">
              <span className="text-vault-gray">Across 5 sectors</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">New Opportunities</p>
                <p className="text-2xl font-bold text-vault-text">47</p>
              </div>
              <Target className="text-blue-500" size={24} />
            </div>
            <div className="mt-2 flex items-center text-sm">
              <span className="text-blue-600">12 reviewed this week</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-vault-gray">IRR</p>
                <p className="text-2xl font-bold text-vault-text">14.7%</p>
              </div>
              <TrendingUp className="text-green-500" size={24} />
            </div>
            <div className="mt-2 flex items-center text-sm">
              <ArrowUpRight className="text-green-500 mr-1" size={16} />
              <span className="text-green-600">Above target (12%)</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Deal Flow */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 size={20} />
                Deal Flow & Investment Opportunities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="new" className="space-y-4">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="new">New (47)</TabsTrigger>
                  <TabsTrigger value="review">Under Review (12)</TabsTrigger>
                  <TabsTrigger value="due-diligence">Due Diligence (6)</TabsTrigger>
                  <TabsTrigger value="committed">Committed (3)</TabsTrigger>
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
                            <p className="font-semibold">Tech Hub Office Complex</p>
                            <p className="text-sm text-vault-gray">Class A Office Building</p>
                          </div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">New</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                        <div>
                          <span className="text-vault-gray">Investment Size:</span>
                          <span className="font-semibold ml-2">$25M</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Expected IRR:</span>
                          <span className="font-semibold ml-2">16.2%</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Location:</span>
                          <span className="font-semibold ml-2">Austin, TX</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Hold Period:</span>
                          <span className="font-semibold ml-2">5 years</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-vault-blue hover:bg-vault-deep">
                          <Eye size={16} className="mr-1" />
                          Review Deal
                        </Button>
                        <Button size="sm" variant="outline">
                          Request Info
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
                            <p className="font-semibold">Industrial Logistics Center</p>
                            <p className="text-sm text-vault-gray">Warehouse & Distribution</p>
                          </div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">New</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                        <div>
                          <span className="text-vault-gray">Investment Size:</span>
                          <span className="font-semibold ml-2">$42M</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Expected IRR:</span>
                          <span className="font-semibold ml-2">18.7%</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Location:</span>
                          <span className="font-semibold ml-2">Phoenix, AZ</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Hold Period:</span>
                          <span className="font-semibold ml-2">7 years</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-vault-blue hover:bg-vault-deep">
                          <Eye size={16} className="mr-1" />
                          Review Deal
                        </Button>
                        <Button size="sm" variant="outline">
                          Request Info
                        </Button>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                            <Building size={20} className="text-purple-600" />
                          </div>
                          <div>
                            <p className="font-semibold">Retail Shopping Plaza</p>
                            <p className="text-sm text-vault-gray">Neighborhood Retail</p>
                          </div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">New</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                        <div>
                          <span className="text-vault-gray">Investment Size:</span>
                          <span className="font-semibold ml-2">$18M</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Expected IRR:</span>
                          <span className="font-semibold ml-2">13.9%</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Location:</span>
                          <span className="font-semibold ml-2">Denver, CO</span>
                        </div>
                        <div>
                          <span className="text-vault-gray">Hold Period:</span>
                          <span className="font-semibold ml-2">10 years</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-vault-blue hover:bg-vault-deep">
                          <Eye size={16} className="mr-1" />
                          Review Deal
                        </Button>
                        <Button size="sm" variant="outline">
                          Request Info
                        </Button>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="review" className="space-y-4">
                  <div className="text-center py-8 text-vault-gray">
                    <Eye size={48} className="mx-auto mb-4 opacity-50" />
                    <p>12 opportunities under detailed review</p>
                    <Button className="mt-4 bg-vault-blue hover:bg-vault-deep">
                      View Review Pipeline
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="due-diligence" className="space-y-4">
                  <div className="text-center py-8 text-vault-gray">
                    <Target size={48} className="mx-auto mb-4 opacity-50" />
                    <p>6 deals in due diligence phase</p>
                    <Button className="mt-4 bg-vault-blue hover:bg-vault-deep">
                      View Due Diligence
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="committed" className="space-y-4">
                  <div className="text-center py-8 text-vault-gray">
                    <Building size={48} className="mx-auto mb-4 opacity-50" />
                    <p>3 committed investments closing soon</p>
                    <Button className="mt-4 bg-vault-blue hover:bg-vault-deep">
                      View Committed Deals
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Portfolio View */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart size={20} />
                Portfolio Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Office</span>
                    <span className="font-semibold">35%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: "35%" }}></div>
                  </div>
                  <p className="text-xs text-vault-gray mt-1">$44.5M invested</p>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Industrial</span>
                    <span className="font-semibold">28%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: "28%" }}></div>
                  </div>
                  <p className="text-xs text-vault-gray mt-1">$35.6M invested</p>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Retail</span>
                    <span className="font-semibold">22%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: "22%" }}></div>
                  </div>
                  <p className="text-xs text-vault-gray mt-1">$27.9M invested</p>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Multifamily</span>
                    <span className="font-semibold">15%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: "15%" }}></div>
                  </div>
                  <p className="text-xs text-vault-gray mt-1">$19.1M invested</p>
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
                  <span className="text-sm">Current IRR</span>
                  <span className="font-semibold text-green-600">14.7%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Target IRR</span>
                  <span className="font-semibold">12.0%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Cash-on-Cash Return</span>
                  <span className="font-semibold text-green-600">8.9%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Occupancy Rate</span>
                  <span className="font-semibold">94.2%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Unrealized Gains</span>
                  <span className="font-semibold text-green-600">+$12.4M</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar size={20} />
                Upcoming Events
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="border-l-4 border-blue-500 pl-4">
                  <div>
                    <p className="font-semibold text-sm">Quarterly Review</p>
                    <p className="text-xs text-vault-gray">Portfolio performance meeting</p>
                    <p className="text-xs text-blue-600">Next Tuesday</p>
                  </div>
                </div>

                <div className="border-l-4 border-green-500 pl-4">
                  <div>
                    <p className="font-semibold text-sm">Distribution Payment</p>
                    <p className="text-xs text-vault-gray">Tech Hub Office Complex</p>
                    <p className="text-xs text-green-600">Dec 15</p>
                  </div>
                </div>

                <div className="border-l-4 border-orange-500 pl-4">
                  <div>
                    <p className="font-semibold text-sm">Property Inspection</p>
                    <p className="text-xs text-vault-gray">Industrial Logistics Center</p>
                    <p className="text-xs text-orange-600">Dec 20</p>
                  </div>
                </div>
              </div>

              <Button variant="outline" className="w-full mt-4">
                View Calendar
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}