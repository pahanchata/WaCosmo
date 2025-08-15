import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LogOut, User } from "lucide-react";

export default function HomePage() {
  const { user, logoutMutation } = useAuth();

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
    } catch (error) {
      // Error is handled by the mutation
    }
  };

  return (
    <div className="min-h-screen bg-dark-primary p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-white text-3xl font-bold">WaCosmo Dashboard</h1>
            <p className="text-gray-400 mt-2">Welcome back, {user?.nickname}!</p>
          </div>
          <Button
            onClick={handleLogout}
            disabled={logoutMutation.isPending}
            variant="outline"
            className="bg-transparent border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
            data-testid="button-logout"
          >
            <LogOut className="mr-2 h-4 w-4" />
            {logoutMutation.isPending ? "Logging out..." : "Logout"}
          </Button>
        </div>

        {/* User Info Card */}
        <Card className="bg-dark-secondary border-dark-accent">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <User className="h-5 w-5" />
              User Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-400">Nickname</label>
                <p className="text-white font-medium" data-testid="text-nickname">
                  {user?.nickname}
                </p>
              </div>
              <div>
                <label className="text-sm text-gray-400">Telegram Username</label>
                <p className="text-white font-medium" data-testid="text-username">
                  @{user?.username}
                </p>
              </div>
              <div>
                <label className="text-sm text-gray-400">User ID</label>
                <p className="text-white font-mono text-sm" data-testid="text-user-id">
                  {user?.id}
                </p>
              </div>
              <div>
                <label className="text-sm text-gray-400">Member Since</label>
                <p className="text-white font-medium" data-testid="text-created-at">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Welcome Message */}
        <Card className="mt-8 bg-gradient-to-r from-purple-primary/10 to-purple-secondary/10 border-purple-primary/30">
          <CardContent className="p-6">
            <h2 className="text-white text-xl font-semibold mb-2">
              🎉 Welcome to WaCosmo!
            </h2>
            <p className="text-gray-300">
              Your account has been successfully verified with Telegram. 
              You now have access to all platform features and secure authentication.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
