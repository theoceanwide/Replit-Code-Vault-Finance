import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Users, 
  Building, 
  Briefcase, 
  UserCheck, 
  FileText, 
  TrendingUp 
} from "lucide-react";

interface RoleSwitcherProps {
  onRoleChange: (role: string) => void;
  currentRole: string;
}

export default function RoleSwitcher({ onRoleChange, currentRole }: RoleSwitcherProps) {
  const roles = [
    {
      id: "super_admin",
      name: "Super Admin",
      description: "System Analytics",
      details: "User stats, deal flow, compliance flags, activity graphs",
      icon: Shield,
      color: "bg-red-100 text-red-800"
    },
    {
      id: "admin",
      name: "Admin",
      description: "User Management",
      details: "User management + flagged accounts",
      icon: UserCheck,
      color: "bg-orange-100 text-orange-800"
    },
    {
      id: "lender",
      name: "Lender",
      description: "Borrower Pipeline",
      details: "Borrower pipeline by stage + borrower profile cards + next actions",
      icon: Building,
      color: "bg-blue-100 text-blue-800"
    },
    {
      id: "broker",
      name: "Broker",
      description: "Client Management",
      details: "Borrower intake + lender connections + tasks list",
      icon: Briefcase,
      color: "bg-green-100 text-green-800"
    },
    {
      id: "broker_admin",
      name: "Broker Admin",
      description: "Team Dashboard",
      details: "Team dashboard with broker activity summary",
      icon: Users,
      color: "bg-purple-100 text-purple-800"
    },
    {
      id: "borrower",
      name: "Borrower",
      description: "Funding Progress",
      details: "Funding progress tracker + matched lenders + upload center",
      icon: FileText,
      color: "bg-cyan-100 text-cyan-800"
    },
    {
      id: "investor",
      name: "Investor",
      description: "Deal Flow",
      details: "Deal flow + portfolio view",
      icon: TrendingUp,
      color: "bg-indigo-100 text-indigo-800"
    }
  ];

  return (
    <Card className="mb-8 border-2 border-dashed border-blue-300 bg-blue-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield size={20} />
          Role-Based Dashboard Demo
        </CardTitle>
        <p className="text-sm text-vault-gray">
          Switch between different user roles to see their specialized dashboards
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="min-w-0 flex-1">
              <Select value={currentRole} onValueChange={onRoleChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a role to view dashboard" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => {
                    const IconComponent = role.icon;
                    return (
                      <SelectItem key={role.id} value={role.id}>
                        <div className="flex items-center gap-2">
                          <IconComponent size={16} />
                          <span>{role.name}</span>
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
            <Badge className={roles.find(r => r.id === currentRole)?.color || "bg-gray-100 text-gray-800"}>
              Current: {roles.find(r => r.id === currentRole)?.name || "Unknown"}
            </Badge>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {roles.map((role) => {
              const IconComponent = role.icon;
              const isActive = currentRole === role.id;
              
              return (
                <Button
                  key={role.id}
                  variant={isActive ? "default" : "outline"}
                  className={`h-auto p-3 justify-start ${isActive ? "bg-vault-blue hover:bg-vault-deep" : ""}`}
                  onClick={() => onRoleChange(role.id)}
                >
                  <div className="flex items-start gap-3 text-left">
                    <IconComponent size={20} className="mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-sm">{role.name}</div>
                      <div className="text-xs opacity-75">{role.description}</div>
                    </div>
                  </div>
                </Button>
              );
            })}
          </div>

          <div className="text-xs text-vault-gray bg-white rounded p-3 border">
            <strong>Current Role Features:</strong> {roles.find(r => r.id === currentRole)?.details}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}