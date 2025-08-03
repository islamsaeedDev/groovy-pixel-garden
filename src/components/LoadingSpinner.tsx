import { Spinner } from "@/components/ui/spinner";

const LoadingSpinner = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-portfolio-primary/5 via-portfolio-secondary/5 to-portfolio-accent/5 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700">
      <div className="text-center space-y-6">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="floating-element absolute top-1/4 left-1/4 w-32 h-32 bg-portfolio-primary/10 rounded-full animate-pulse"></div>
          <div className="floating-element absolute top-3/4 right-1/4 w-24 h-24 bg-portfolio-secondary/10 rounded-full animate-pulse delay-300"></div>
          <div className="floating-element absolute top-1/2 right-1/3 w-16 h-16 bg-portfolio-accent/10 rounded-full animate-pulse delay-700"></div>
        </div>
        
        {/* Main spinner */}
        <div className="relative z-10">
          <Spinner size="xl" className="mx-auto" />
        </div>
        
        {/* Loading text with typewriter effect */}
        <div className="space-y-2 relative z-10">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white animate-pulse">
            Loading
          </h2>
          <p className="text-gray-600 dark:text-gray-300 animate-fade-in">
            Preparing your experience...
          </p>
        </div>
        
        {/* Progress dots */}
        <div className="flex justify-center space-x-2 relative z-10">
          <div className="w-2 h-2 bg-portfolio-primary rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-portfolio-primary rounded-full animate-bounce delay-100"></div>
          <div className="w-2 h-2 bg-portfolio-primary rounded-full animate-bounce delay-200"></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;