import Footer from '@/app/components/Footer';
import Navbar from '@/app/components/Navbar';

 export const metadata = {
  title: "Categories",
  robots: { index: false, follow: false },
};
async function getCategories() {
 
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/categories`, { cache: 'no-store' });
  return res.json();
}

export default async function CategoriesPage() {
  const data = await getCategories();
  const categories = data.categories || [];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <h1 className="text-3xl font-semibold text-white">Categories</h1>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
  {categories.map((category: any) => (
    <div
      key={category._id}
      className="rounded-2xl overflow-hidden border border-slate-700 bg-slate-900"
    >
      <img
        src={category.image}
        alt={category.name}
        className="h-56 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold text-white">
          {category.name}
        </h2>

        <p className="text-slate-400 mt-2">
          {category.slug}
        </p>
      </div>
    </div>
  ))}
</div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
