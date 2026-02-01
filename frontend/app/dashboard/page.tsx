"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// ---------------- TYPES ----------------
interface User {
  name: string;
  email: string;
}

interface Deal {
  _id: string;
  title: string;
  partner?: string;
  description?: string;
  benefit?: string;
  image?: string;
  isLocked?: boolean;
}

interface Claim {
  _id: string;
  deal: Deal;
  status: "pending" | "approved" | "rejected";
}

// ---------------- COMPONENT ----------------
export default function DashboardPage() {
  const pathname = usePathname();
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [claims, setClaims] = useState<Claim[]>([]);

  // 🔐 Load logged-in user
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!storedUser || !token) {
      router.push("/login");
      return;
    }

    setUser(JSON.parse(storedUser));
    fetchMyClaims(token);
  }, []);

  // 📦 Fetch claimed deals
  const fetchMyClaims = async (token: string) => {
    try {
      const res = await fetch("http://localhost:5000/api/claims/my", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      console.log("Claims API response:", data); // 🔥 Check in console

      if (Array.isArray(data)) {
        setClaims(data);
      } else {
        console.error("Claims API error:", data);
        setClaims([]);
      }
    } catch (err) {
      console.error("Failed to load claims", err);
      setClaims([]);
    }
  };

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Deals", href: "/deals" },
    { name: "Dashboard", href: "/dashboard" },
  ];

  return (
    <>
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white shadow">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            Startify Hub
          </Link>

          <nav className="flex gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`font-medium ${
                  pathname === link.href
                    ? "text-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-md text-sm"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="min-h-screen bg-[#F5F9FF] px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">
            Welcome, {user?.name}
          </h1>
          <p className="text-gray-600 mb-8">
            Email: {user?.email}
          </p>

          <h2 className="text-2xl font-semibold mb-4">
            Your Claimed Deals
          </h2>

          {claims.length === 0 ? (
            <p className="text-gray-500">
              You haven't claimed any deals yet.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {claims.map((claim) => (
                <motion.div
                  key={claim._id}
                  whileHover={{ y: -4 }}
                  className="bg-white p-6 rounded-xl shadow"
                >
                  <div className="flex gap-4 mb-4">
                    <Image
                      src={claim.deal.image || "/default-logo.png"}
                      alt={claim.deal.title}
                      width={48}
                      height={48}
                    />
                    <div>
                      <h3 className="font-semibold">
                        {claim.deal.title}
                      </h3>
                      {claim.deal.partner && (
                        <p className="text-sm text-gray-500">
                          {claim.deal.partner}
                        </p>
                      )}
                    </div>
                  </div>

                  {claim.deal.description && (
                    <p className="text-gray-700 mb-2">
                      {claim.deal.description}
                    </p>
                  )}
                  {claim.deal.benefit && (
                    <p className="text-blue-600 font-semibold mb-2">
                      {claim.deal.benefit}
                    </p>
                  )}

                  <span
                    className={`px-3 py-1 text-sm rounded ${
                      claim.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : claim.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {claim.status.toUpperCase()}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
