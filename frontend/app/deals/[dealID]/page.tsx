"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface Deal {
  _id: string;
  title: string;
  description?: string;
  category?: string;
  partner?: string;
  eligibility?: string;
  isLocked?: boolean;
  benefit?: string;
  image?: string; // backend me image field
}

export default function DealDetailPage() {
  const { dealID } = useParams(); // string
  const router = useRouter();
  const pathname = usePathname();

  const [deal, setDeal] = useState<Deal | null>(null);
  const [claimed, setClaimed] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  // ✅ Fetch single deal from backend
  useEffect(() => {
    const fetchDeal = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/deals/${dealID}`);
        const data = await res.json();
        setDeal(data);
      } catch (err) {
        console.error("Failed to fetch deal:", err);
      }
    };

    fetchDeal();
  }, [dealID]);

  // ✅ Check if already claimed from localStorage
  useEffect(() => {
    const claimedDeals = JSON.parse(localStorage.getItem("claimedDeals") || "[]") as string[];
    if (claimedDeals.includes(dealID)) setClaimed(true);
  }, [dealID]);

  const handleClaim = () => {
    setClaimed(true);
    setShowPopup(true);

    const claimedDeals = JSON.parse(localStorage.getItem("claimedDeals") || "[]") as string[];
    if (!claimedDeals.includes(dealID)) {
      claimedDeals.push(dealID); // string
      localStorage.setItem("claimedDeals", JSON.stringify(claimedDeals));
    }

    setTimeout(() => setShowPopup(false), 3000);
  };

  if (!deal) {
    return <p className="text-center mt-20 text-gray-600">Loading deal...</p>;
  }

  // ✅ Navbar links
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Deals", href: "/deals" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full bg-white shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold text-blue-600 tracking-tight">
            Startify Hub
          </Link>

          <nav className="flex items-center gap-10">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <motion.div key={link.name} whileTap={{ scale: 0.92 }}>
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
            className="bg-blue-600 text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-blue-700 transition shadow-sm"
          >
            Get Started
          </motion.button>
        </div>
      </header>

      {/* Page Content */}
      <main className="min-h-screen bg-[#F5F9FF] px-6 py-12 relative">
        {showPopup && (
          <div className="fixed top-5 right-5 bg-green-500 text-white px-6 py-3 rounded shadow-lg z-50">
            Successfully claimed the deal!
          </div>
        )}

        <button
          onClick={() => router.back()}
          className="mb-6 px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          &larr; Back to Deals
        </button>

        <motion.div
          whileHover={{ y: -4, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
          className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-8 transition-all"
        >
          <div className="flex items-center gap-6 mb-6">
            <img
              src={deal.image || "/default-logo.png"}
              alt={deal.partner}
              className="w-16 h-16"
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{deal.title}</h1>
              <p className="text-gray-700">{deal.partner}</p>
              <p className="text-sm mt-1 px-2 py-1 bg-gray-200 inline-block rounded text-gray-800">
                {deal.category}
              </p>
            </div>
          </div>

          <div className="mb-4">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Description</h2>
            <p className="text-gray-700">{deal.description}</p>
          </div>

          <div className="mb-4">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Eligibility</h2>
            <p className="text-gray-700">{deal.eligibility || "No special requirements"}</p>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Benefit</h2>
            <p className="text-blue-600 font-semibold text-lg">{deal.benefit}</p>
          </div>

          {deal.isLocked ? (
            <button
              disabled
              className="w-full py-3 rounded-md bg-gray-300 text-gray-500 cursor-not-allowed text-lg font-medium"
            >
              Verification required
            </button>
          ) : (
            <button
              onClick={handleClaim}
              disabled={claimed}
              className={`w-full py-3 rounded-md text-lg font-medium transition ${
                claimed ? "bg-green-500 text-white cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              {claimed ? "Deal Claimed" : "Claim Deal"}
            </button>
          )}
        </motion.div>
      </main>
    </>
  );
}
