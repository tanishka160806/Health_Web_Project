import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Star, MapPin, Clock, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "react-router-dom";

const specializations = ["All", "Cardiology", "Dermatology", "Neurology", "Pediatrics", "Orthopedics", "Ophthalmology", "General Medicine"];

const doctors = [
  { id: 1, name: "Dr. Sarah Williams", specialty: "Cardiology", rating: 4.9, experience: "15 years", available: true, image: "SW", location: "Building A, Floor 3" },
  { id: 2, name: "Dr. David Lee", specialty: "Dermatology", rating: 4.8, experience: "12 years", available: true, image: "DL", location: "Building B, Floor 1" },
  { id: 3, name: "Dr. Maria Garcia", specialty: "Pediatrics", rating: 4.9, experience: "18 years", available: false, image: "MG", location: "Building A, Floor 2" },
  { id: 4, name: "Dr. James Brown", specialty: "Neurology", rating: 4.7, experience: "20 years", available: true, image: "JB", location: "Building C, Floor 4" },
  { id: 5, name: "Dr. Emily Chen", specialty: "Orthopedics", rating: 4.8, experience: "10 years", available: true, image: "EC", location: "Building B, Floor 3" },
  { id: 6, name: "Dr. Michael Taylor", specialty: "Ophthalmology", rating: 4.6, experience: "14 years", available: true, image: "MT", location: "Building A, Floor 1" },
  { id: 7, name: "Dr. Jessica Martinez", specialty: "General Medicine", rating: 4.9, experience: "16 years", available: true, image: "JM", location: "Building D, Floor 2" },
  { id: 8, name: "Dr. Andrew Wilson", specialty: "Cardiology", rating: 4.7, experience: "11 years", available: false, image: "AW", location: "Building A, Floor 3" },
];

const DoctorsPage = () => {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");

  const filtered = useMemo(() => {
    return doctors.filter((d) => {
      const matchSearch = d.name.toLowerCase().includes(search.toLowerCase());
      const matchSpec = specialty === "All" || d.specialty === specialty;
      return matchSearch && matchSpec;
    });
  }, [search, specialty]);

  return (
    <div className="flex flex-col">
      <section className="bg-hero-gradient py-20 md:py-28">
        <div className="container text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl font-bold text-primary-foreground md:text-5xl"
          >
            Our Doctors
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-xl text-primary-foreground/80"
          >
            Find the right specialist for your needs. Book an appointment in seconds.
          </motion.p>
        </div>
      </section>

      <section className="py-10 md:py-16">
        <div className="container">
          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex flex-col gap-4 rounded-xl border border-border bg-card p-4 shadow-card sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search doctors..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={specialty} onValueChange={setSpecialty}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Specialization" />
                </SelectTrigger>
                <SelectContent>
                  {specializations.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </motion.div>

          {/* Results */}
          <p className="mb-4 text-sm text-muted-foreground">{filtered.length} doctor{filtered.length !== 1 ? "s" : ""} found</p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((doc, i) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group rounded-xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-card-hover hover:-translate-y-1"
              >
                <div className="mb-4 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-hero-gradient font-display text-lg font-bold text-primary-foreground">
                    {doc.image}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-display font-semibold text-foreground">{doc.name}</h3>
                    <p className="text-sm text-primary">{doc.specialty}</p>
                  </div>
                </div>

                <div className="mb-4 space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-accent text-accent" /> {doc.rating} rating
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" /> {doc.experience}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" /> {doc.location}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <Badge variant={doc.available ? "default" : "secondary"} className={doc.available ? "bg-accent text-accent-foreground" : ""}>
                    {doc.available ? "Available" : "Unavailable"}
                  </Badge>
                  <Link to="/login">
                    <Button size="sm" disabled={!doc.available} className="bg-hero-gradient text-primary-foreground hover:opacity-90">
                      Book
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-16 text-center text-muted-foreground">
              No doctors found matching your criteria.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default DoctorsPage;
