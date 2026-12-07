import { Helmet } from "react-helmet-async";
import StructuredData from "@/components/StructuredData";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Craftsmanship from "@/components/Craftsmanship";
import { breadcrumbSchema } from "@/lib/structured-data";

const CraftsmanshipPage = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Passementerie Craftsmanship | Patwa Manufacturer</title>
      <meta
        name="description"
        content="Explore decorative passementerie for curtains, upholstery, and furnishing projects, including tassels, fringes, braids, and cords."
      />
      <link rel="canonical" href="https://patwamanufacturer.com/craftsmanship" />
    </Helmet>
    <StructuredData schema={breadcrumbSchema([{ name: "Craftsmanship", path: "/craftsmanship" }])} />
    <Header />
    <main className="pt-20">
      <section className="container-custom py-12">
        <h1 className="font-serif text-4xl font-medium text-foreground">Passementerie craftsmanship</h1>
        <p className="mt-4 max-w-3xl text-muted-foreground">
          Patwa Manufacturer makes decorative textile accessories for interior designers, furnishing makers, and other trade buyers.
        </p>
      </section>
      <Craftsmanship />
    </main>
    <Footer />
  </div>
);

export default CraftsmanshipPage;