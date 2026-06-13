import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default async function UniversitiesPage() {
  // Uncomment and fetch from DB once seeded
  // const universities = await prisma.university.findMany({
  //   orderBy: { name: 'asc' }
  // });
  
  // Mock data for initial UI
  const universities = [
    { id: '1', name: 'Goa University', slug: 'goa-university', courses: 5 },
    { id: '2', name: 'Mumbai University', slug: 'mumbai-university', courses: 12 },
    { id: '3', name: 'SPPU (Pune)', slug: 'sppu', courses: 18 },
    { id: '4', name: 'VTU', slug: 'vtu', courses: 8 }
  ];

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">Universities</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Browse study materials, notes, and previous year question papers categorized by university and syllabus. 
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {universities.map((uni) => (
          <Link key={uni.id} href={`/universities/${uni.slug}`} className="group relative rounded-xl border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>
            <h2 className="font-semibold text-lg mb-2">{uni.name}</h2>
            <p className="text-sm text-muted-foreground">{uni.courses} Courses Available</p>
            <div className="mt-4 text-sm font-medium text-primary flex items-center">
              View materials <span className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1">&rarr;</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
