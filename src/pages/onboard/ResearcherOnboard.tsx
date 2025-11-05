import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Microscope } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const ResearcherOnboard = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    affiliation: "",
    specialties: "",
    interests: "",
    orcid: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast.error("You must be logged in");
        navigate("/auth/researcher");
        return;
      }

      // Create researcher profile
      const specialtiesArray = formData.specialties.split(',').map(s => s.trim());
      
      const { error: researcherError } = await supabase
        .from('researcher_profiles')
        .insert({
          user_id: user.id,
          affiliation: formData.affiliation,
          specialties: specialtiesArray,
          research_interests: [formData.interests],
          orcid: formData.orcid || null,
        });

      if (researcherError) throw researcherError;

      toast.success("Profile created! Redirecting to your dashboard...");
      setTimeout(() => {
        setIsLoading(false);
        navigate("/dashboard");
      }, 1000);
    } catch (error) {
      console.error("Error creating profile:", error);
      toast.error("Failed to create profile. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-elevated">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
              <Microscope className="w-6 h-6 text-secondary" />
            </div>
          </div>
          <CardTitle className="text-2xl">Complete Your Researcher Profile</CardTitle>
          <CardDescription>
            Help us connect you with relevant collaborators and opportunities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="affiliation">Affiliation / Institution</Label>
              <Input
                id="affiliation"
                type="text"
                placeholder="Stanford University School of Medicine"
                value={formData.affiliation}
                onChange={(e) => setFormData({ ...formData, affiliation: e.target.value })}
                required
              />
            </div>

            <div>
              <Label htmlFor="specialties">Specialties</Label>
              <Input
                id="specialties"
                type="text"
                placeholder="Oncology, Immunotherapy, Clinical Trials"
                value={formData.specialties}
                onChange={(e) => setFormData({ ...formData, specialties: e.target.value })}
                required
              />
              <p className="text-sm text-muted-foreground mt-1">
                Separate multiple specialties with commas
              </p>
            </div>

            <div>
              <Label htmlFor="interests">Research Interests</Label>
              <Textarea
                id="interests"
                placeholder="Describe your current research focus and interests..."
                value={formData.interests}
                onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                required
                rows={4}
                className="resize-none"
              />
            </div>

            <div>
              <Label htmlFor="orcid">ORCID iD (Optional)</Label>
              <Input
                id="orcid"
                type="text"
                placeholder="0000-0002-1825-0097"
                value={formData.orcid}
                onChange={(e) => setFormData({ ...formData, orcid: e.target.value })}
              />
              <p className="text-sm text-muted-foreground mt-1">
                We can import your publications automatically
              </p>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="ghost"
                onClick={() => navigate("/")}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="secondary"
                disabled={isLoading}
                className="flex-1"
              >
                {isLoading ? "Setting up..." : "Complete Profile"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResearcherOnboard;
