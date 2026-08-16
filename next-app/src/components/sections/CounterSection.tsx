import { Section, Container } from "@/components/ui/Section";
import { Users, CheckCircle, Award, MapPin } from "lucide-react";

export default function CounterSection() {
  return (
    <Section className="bg-gradient-to-br from-slate-900 to-blue-900 text-white">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          
          <div className="flex flex-col items-center">
            <div className="bg-white/10 p-4 rounded-2xl mb-4 backdrop-blur-sm">
              <Users className="h-8 w-8 text-blue-400" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-2">500+</h2>
            <p className="text-blue-100 font-medium">Happy Customers</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="bg-white/10 p-4 rounded-2xl mb-4 backdrop-blur-sm">
              <CheckCircle className="h-8 w-8 text-emerald-400" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-2">300+</h2>
            <p className="text-blue-100 font-medium">Projects Completed</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="bg-white/10 p-4 rounded-2xl mb-4 backdrop-blur-sm">
              <Award className="h-8 w-8 text-blue-400" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-2">150+</h2>
            <p className="text-blue-100 font-medium">Professional Staff</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="bg-white/10 p-4 rounded-2xl mb-4 backdrop-blur-sm">
              <MapPin className="h-8 w-8 text-emerald-400" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-2">50+</h2>
            <p className="text-blue-100 font-medium">City Coverage</p>
          </div>

        </div>
      </Container>
    </Section>
  );
}
