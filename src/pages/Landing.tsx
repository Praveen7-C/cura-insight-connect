import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Heart, Microscope, Search, Users, Sparkles, Shield } from "lucide-react";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="flex items-center justify-center mb-6">
              <Heart className="w-12 h-12 mr-3" />
              <h1 className="text-5xl font-bold">CuraLink</h1>
            </div>
            <p className="text-xl mb-4 text-white/95">
              AI-Powered Clinical Trial & Research Discovery
            </p>
            <p className="text-lg mb-10 text-white/85 max-w-2xl mx-auto">
              Connecting patients to life-changing clinical trials and researchers to breakthrough collaborations—all in one trusted platform.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                variant="accent" 
                size="lg"
                onClick={() => navigate("/auth/patient")}
                className="min-w-[240px] h-14 text-lg"
              >
                <Heart className="w-5 h-5 mr-2" />
                I am a Patient / Caregiver
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => navigate("/auth/researcher")}
                className="min-w-[240px] h-14 text-lg bg-white/10 border-white text-white hover:bg-white hover:text-primary"
              >
                <Microscope className="w-5 h-5 mr-2" />
                I am a Researcher
              </Button>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            How CuraLink Helps
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-card p-8 rounded-xl shadow-card hover:shadow-elevated transition-all">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Search className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">Smart Discovery</h3>
              <p className="text-muted-foreground">
                Find relevant clinical trials, research papers, and experts personalized to your condition and location.
              </p>
            </div>
            
            <div className="bg-card p-8 rounded-xl shadow-card hover:shadow-elevated transition-all">
              <div className="w-14 h-14 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">AI Summaries</h3>
              <p className="text-muted-foreground">
                Complex medical information translated into simple, understandable language—no PhD required.
              </p>
            </div>
            
            <div className="bg-card p-8 rounded-xl shadow-card hover:shadow-elevated transition-all">
              <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">Connect & Collaborate</h3>
              <p className="text-muted-foreground">
                Request meetings with researchers, join community forums, and build meaningful connections.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4 text-foreground">Your Privacy Matters</h2>
            <p className="text-muted-foreground">
              All AI summaries are for informational purposes only and not medical advice. 
              We protect your data with industry-standard encryption and never share your information without consent.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2025 CuraLink. Empowering healthcare discovery.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
