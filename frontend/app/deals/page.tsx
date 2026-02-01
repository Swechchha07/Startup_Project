"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";


interface Deal {
  _id: string;
  title: string;
  description: string;
  category: string;
  partner: string;
  eligibility?: string;
  isLocked: boolean;
  image: string;
}

const categories = [
  "All",
  "Cloud",
  "Design",
  "Productivity",
  "Communication",
  "Finance",
  "Database",
  "Learning",
];

const accessTypes = ["All", "Unlocked", "Locked"];

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [accessFilter, setAccessFilter] = useState("All");
  const pathname = usePathname();
  const router = useRouter();


  // 🔹 Navbar links
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Deals", href: "/deals" },
    { name: "My Profile", href: "/dashboard" },
    { name: "Contact", href: "/contact" },
  ];

  // 🔹 Fetch deals from backend
  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/deals");
        const data = await res.json();
        setDeals(data);
      } catch (err) {
        console.error("Failed to fetch deals", err);
      }
    };
    fetchDeals();
  }, []);

  // 🔹 Filter deals
  const filteredDeals = deals.filter((deal) => {
    const matchesSearch = deal.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === "All" || deal.category === categoryFilter;
    const matchesAccess =
      accessFilter === "All" ||
      (accessFilter === "Locked" && deal.isLocked) ||
      (accessFilter === "Unlocked" && !deal.isLocked);

    return matchesSearch && matchesCategory && matchesAccess;
  });

  return (
    <>
      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 w-full bg-white shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            Startify Hub
          </Link>

          <nav className="flex items-center gap-10">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <motion.div key={link.name} whileTap={{ scale: 0.95 }}>
                  <Link
                    href={link.href}
                    className={`relative text-base font-semibold transition ${
                      active ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute left-0 -bottom-1 h-[2px] w-full transition-all duration-300 ${
                        active ? "bg-blue-600" : "bg-transparent group-hover:bg-blue-600"
                      }`}
                    />
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push("/")}
            className="bg-blue-600 text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-blue-700 transition shadow-sm"
          >
            Get Started
          </motion.button>
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-screen bg-[#F5F9FF] px-6 py-12 pt-24">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-6">Startup Deals</h1>

          {/* Filters */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search deals..."
              className="px-4 py-3 border rounded"
            />

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-3 border rounded"
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>

            <select
              value={accessFilter}
              onChange={(e) => setAccessFilter(e.target.value)}
              className="px-4 py-3 border rounded"
            >
              {accessTypes.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </div>

          {/* Deal Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDeals.map((deal) => (
              <motion.div
                key={deal._id}
                whileHover={{ y: -4 }}
                className="bg-white p-6 rounded-xl shadow"
              >
                {/* IMAGE */}
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-12 h-12 object-contain mb-3"
                />

                <h2 className="font-semibold text-lg">{deal.title}</h2>
                <p className="text-sm text-gray-600">{deal.description}</p>

                {deal.isLocked ? (
                  <button
                    disabled
                    className="mt-4 w-full bg-gray-200 py-2 rounded text-gray-500"
                  >
                    Locked
                  </button>
                ) : (
                  <Link
                    href={`/deals/${deal._id}`}
                    className="block mt-4 text-center bg-blue-600 text-white py-2 rounded"
                  >
                    Claim Deal
                  </Link>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm">
          <p>© 2026 Startify Hub. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="hover:text-blue-600 cursor-pointer transition">Privacy</span>
            <span className="hover:text-blue-600 cursor-pointer transition">Terms</span>
            <span className="hover:text-blue-600 cursor-pointer transition">Support</span>
          </div>
        </div>
      </footer>
    </>
  );
}
