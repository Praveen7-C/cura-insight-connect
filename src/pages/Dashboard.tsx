import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, FileText, Users, Star, MapPin, Calendar, Sparkles, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

// Mock data for demo
const mockTrials = [
  {
    id: 1,
    title: "Phase II Study of Novel Immunotherapy for Breast Cancer",
    phase: "Phase II",
    status: "Recruiting",
    location: "San Francisco, CA",
    aiSummary: "This trial tests a new treatment that helps your immune system fight breast cancer cells. It's for patients who haven't responded well to standard treatments.",
  },
  {
    id: 2,
    title: "Early Detection Screening Study for High-Risk Patients",
    phase: "Phase I",
    status: "Recruiting",
    location: "Palo Alto, CA",
    aiSummary: "A study focused on finding cancer earlier using advanced imaging techniques. Ideal for people with family history of cancer.",
  },
];

const mockPublications = [
  {
    id: 1,
    title: "Recent Advances in Targeted Cancer Therapy",
    journal: "Nature Medicine",
    date: "2024",
    aiSummary: "This paper explains new, precise treatments that attack only cancer cells while leaving healthy cells alone, reducing side effects.",
  },
  {
    id: 2,
    title: "Patient-Centered Approaches in Clinical Trial Design",
    journal: "JAMA Oncology",
    date: "2024",
    aiSummary: "Research showing how involving patients in trial planning leads to better outcomes and more relevant studies.",
  },
];

const mockExperts = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    specialty: "Oncology, Immunotherapy",
    affiliation: "Stanford Medical Center",
  },
  {
    id: 2,
    name: "Dr. Michael Rodriguez",
    specialty: "Clinical Trials, Breast Cancer Research",
    affiliation: "UCSF Medical Center",
  },
];

const Dashboard = () => {
  const [favorites, setFavorites] = useState<number[]>([]);
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/');
    }
  }, [user, loading, navigate]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-6 h-6 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">CuraLink</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">Favorites</Button>
              <Button variant="ghost" size="sm">Forums</Button>
              <Button variant="outline" size="sm" onClick={signOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-sm font-semibold text-primary">{user?.email?.substring(0, 2).toUpperCase()}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Welcome back!</h2>
          <p className="text-muted-foreground">
            Here are personalized recommendations based on your profile
          </p>
        </div>

        {/* Clinical Trials Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <FileText className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">Clinical Trials for You</h3>
            </div>
            <Button variant="outline">View All</Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {mockTrials.map((trial) => (
              <Card key={trial.id} className="shadow-card hover:shadow-elevated transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary">{trial.phase}</Badge>
                        <Badge className="bg-secondary text-secondary-foreground">{trial.status}</Badge>
                      </div>
                      <CardTitle className="text-lg mb-2">{trial.title}</CardTitle>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {trial.location}
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleFavorite(trial.id)}
                    >
                      <Star 
                        className={`w-5 h-5 ${favorites.includes(trial.id) ? 'fill-accent text-accent' : 'text-muted-foreground'}`}
                      />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="bg-primary/5 p-4 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-foreground mb-1">AI Summary</p>
                        <p className="text-sm text-muted-foreground">{trial.aiSummary}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1">View Details</Button>
                    <Button variant="outline" className="flex-1">Contact</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Publications Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <FileText className="w-6 h-6 text-secondary" />
              <h3 className="text-2xl font-bold text-foreground">Relevant Research</h3>
            </div>
            <Button variant="outline">View All</Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {mockPublications.map((pub) => (
              <Card key={pub.id} className="shadow-card hover:shadow-elevated transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">{pub.title}</CardTitle>
                      <CardDescription>
                        {pub.journal} · {pub.date}
                      </CardDescription>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleFavorite(pub.id + 100)}
                    >
                      <Star 
                        className={`w-5 h-5 ${favorites.includes(pub.id + 100) ? 'fill-accent text-accent' : 'text-muted-foreground'}`}
                      />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="bg-secondary/5 p-4 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-foreground mb-1">AI Summary</p>
                        <p className="text-sm text-muted-foreground">{pub.aiSummary}</p>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">Read Paper</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Experts Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Users className="w-6 h-6 text-accent" />
              <h3 className="text-2xl font-bold text-foreground">Connect with Experts</h3>
            </div>
            <Button variant="outline">View All</Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {mockExperts.map((expert) => (
              <Card key={expert.id} className="shadow-card hover:shadow-elevated transition-all">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1">{expert.name}</CardTitle>
                      <CardDescription className="mb-2">{expert.specialty}</CardDescription>
                      <p className="text-sm text-muted-foreground">{expert.affiliation}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Button variant="accent" className="flex-1">Request Meeting</Button>
                    <Button variant="outline" className="flex-1">View Profile</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
