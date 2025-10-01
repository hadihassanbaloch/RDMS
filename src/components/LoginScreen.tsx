import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Shield, User, Crown, Chrome } from "lucide-react";
import logo from "@/assets/logo.png";

export type UserRole = "admin" | "manager" | "employee";

interface LoginProps {
  onLogin: (role: UserRole) => void;
}

export function LoginScreen({ onLogin }: LoginProps) {
  const handleRoleLogin = (role: UserRole) => {
    onLogin(role);
  };

  const handleSSOLogin = (provider: 'google' | 'microsoft') => {
    // Handle SSO login - for now, default to employee role
    onLogin('employee');
  };

  const roleIcons = {
    admin: Crown,
    manager: Shield,
    employee: User,
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-muted via-background to-secondary-light flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Branding */}
        <div className="flex items-center justify-center mb-8 space-x-4">
          <img src={logo} alt="Ruya" className="w-16 h-16" />
          <div className="text-left">
            <h1 className="text-3xl font-bold text-primary mb-1">Ruya DMS</h1>
            <p className="text-muted-foreground text-lg">Document Management System</p>
          </div>
        </div>

        <Card className="glass-panel shadow-xl border-0">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl font-semibold">Sign In</CardTitle>
            <p className="text-sm text-muted-foreground">Connect with your preferred method</p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* SSO Options - Top Priority */}
            <div className="space-y-3">
              <Button 
                onClick={() => handleSSOLogin('google')}
                variant="outline" 
                className="w-full h-12 text-base font-medium"
              >
                <Chrome className="w-5 h-5 mr-3" />
                Connect with Google
              </Button>
              <Button 
                onClick={() => handleSSOLogin('microsoft')}
                variant="outline" 
                className="w-full h-12 text-base font-medium"
              >
                <div className="w-5 h-5 mr-3 bg-primary rounded-sm flex items-center justify-center">
                  <span className="text-sm text-primary-foreground font-bold">M</span>
                </div>
                Connect with Microsoft
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-3 text-muted-foreground">Or select your role</span>
              </div>
            </div>

            {/* Role Selection - Link Buttons */}
            <div className="space-y-2">
              {Object.entries(roleIcons).map(([role, Icon]) => (
                <Button
                  key={role}
                  onClick={() => handleRoleLogin(role as UserRole)}
                  variant="ghost"
                  className="w-full h-14 justify-start text-left hover:bg-muted/50"
                >
                  <div className="flex items-center space-x-4 w-full">
                    <Icon className="w-6 h-6 text-primary" />
                    <div className="flex-1">
                      <div className="font-medium capitalize">{role}</div>
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-6 text-xs text-muted-foreground">
          <p>© 2024 Ruya DMS. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}