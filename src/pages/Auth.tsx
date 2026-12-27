import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Show, SignIn } from "@clerk/react";
import { Navigate, useNavigate } from "react-router-dom";

const hasClerkKey = Boolean(import.meta.env.VITE_CLERK_PUBLISHABLE_KEY);

const Auth = () => {
  const navigate = useNavigate();

  if (!hasClerkKey) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-portfolio-primary via-portfolio-secondary to-portfolio-accent p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl">Clerk Setup Required</CardTitle>
            <CardDescription>
              Set <code>VITE_CLERK_PUBLISHABLE_KEY</code> and{" "}
              <code>CLERK_SECRET_KEY</code> in your environment variables to
              enable authentication.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="ghost"
              className="w-full"
              onClick={() => navigate("/")}
            >
              Back to Portfolio
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-portfolio-primary via-portfolio-secondary to-portfolio-accent p-4 gap-4">
      <Show when="signed-in">
        <Navigate to="/admin" replace />
      </Show>
      <Show when="signed-out">
        <SignIn
          routing="path"
          path="/auth"
          forceRedirectUrl="/admin"
          appearance={{
            elements: {
              footerAction: { display: "none" },
              socialButtons: { display: "none" },
              dividerRow: { display: "none" },
            },
          }}
        />
        <Button
          variant="ghost"
          className="text-primary-foreground"
          onClick={() => navigate("/")}
        >
          Back to Portfolio
        </Button>
      </Show>
    </div>
  );
};

export default Auth;
