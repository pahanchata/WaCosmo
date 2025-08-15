import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginUser } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Loader2 } from "lucide-react";
import { Link } from "wouter";
import avatarImage from "@assets/ChatGPT Image 15 авг. 2025 г., 17_25_58_1755260860009.png";

export default function AuthPage() {
  const { user, loginMutation } = useAuth();
  const [, setLocation] = useLocation();

  // Initialize form before any early returns
  const loginForm = useForm<LoginUser>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  // Redirect if already logged in (using useEffect to avoid render issues)
  useEffect(() => {
    if (user) {
      setLocation("/");
    }
  }, [user, setLocation]);

  // Don't render the form if user is already logged in
  if (user) {
    return null;
  }


  const onLogin = async (data: LoginUser) => {
    try {
      await loginMutation.mutateAsync(data);
      setLocation("/");
    } catch (error) {
      // Error is handled by the mutation
    }
  };


  return (
    <div className="min-h-screen bg-dark-primary flex items-center justify-center p-4">
      <div className="flex w-full max-w-6xl gap-8">
        {/* Left side - Auth Form */}
        <div className="flex-1 max-w-md mx-auto">
          <Card className="bg-dark-secondary border-dark-accent shadow-2xl">
            <CardContent className="p-8">
              {/* Brand Header */}
              <div className="mb-8">
                <h1 className="text-white text-xl font-semibold mb-1">WaCosmo</h1>
                <h2 className="text-white text-3xl font-bold">Login</h2>
              </div>

              {/* Login Form */}
              <Form {...loginForm}>
                <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
                  <FormField
                    control={loginForm.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            {...field}
                            type="text"
                            placeholder="Telegram Username"
                            className="bg-gray-900 border-2 border-gray-600 focus:border-purple-500 rounded-xl px-4 py-3 text-white placeholder-gray-400 outline-none"
                            data-testid="input-telegram-username"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={loginForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            {...field}
                            type="password"
                            placeholder="Password"
                            className="bg-gray-900 border-2 border-gray-600 focus:border-purple-500 rounded-xl px-4 py-3 text-white placeholder-gray-400 outline-none"
                            data-testid="input-password"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    disabled={loginMutation.isPending}
                    className="w-full bg-gradient-to-r from-purple-primary to-purple-secondary hover:from-purple-secondary hover:to-purple-primary text-white font-medium py-3 rounded-xl transition-all duration-300 transform hover:scale-[1.02]"
                    data-testid="button-login"
                  >
                    {loginMutation.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Logging in...
                      </>
                    ) : (
                      "Log In"
                    )}
                  </Button>
                </form>
              </Form>

              {/* Form Switcher */}
              <div className="mt-6 text-center">
                <Link to="/register">
                  <button
                    className="text-gray-400 hover:text-purple-primary transition-colors duration-300"
                    data-testid="button-switch-to-register"
                  >
                    Don't have an account? Register
                  </button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right side - Hero Section */}
        <div className="flex-1 hidden lg:flex items-center justify-center">
          <div className="text-center space-y-6 max-w-md">
            <div className="w-32 h-32 mx-auto rounded-full overflow-hidden">
              <img src={avatarImage} alt="WaCosmo Astronaut" className="w-full h-full object-cover" />
            </div>
            <h2 className="text-4xl font-bold text-white">Welcome Back to WaCosmo</h2>
            <p className="text-gray-400 text-lg leading-relaxed">Sign in before renting out rooms for different services.</p>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center justify-center gap-3">
                <div className="w-2 h-2 bg-purple-primary rounded-full"></div>
                <span>WhatsApp</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <div className="w-2 h-2 bg-purple-primary rounded-full"></div>
                <span>Max</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <div className="w-2 h-2 bg-purple-primary rounded-full"></div>
                <span>Modern interface</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
