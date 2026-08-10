"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  MessageSquare,
  Package,
  LogOut,
  Mail,
  Eye,
  Trash2,
} from "lucide-react";

interface Inquiry {
  _id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  product: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export default function AdminDashboardPage() {
  const locale = useLocale();
  const router = useRouter();
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState<"dashboard" | "inquiries" | "products">("dashboard");
  const [loading, setLoading] = useState(true);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const getToken = () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("admin_token");
    }
    return null;
  };

  const fetchData = useCallback(async () => {
    const token = getToken();
    if (!token) {
      router.push(`/${locale}/admin/login`);
      return;
    }

    try {
      const [inqRes, prodRes] = await Promise.all([
        fetch(`${apiUrl}/api/inquiries`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(`${apiUrl}/api/products`),
      ]);

      if (inqRes.ok) {
        const inqData = await inqRes.json();
        setInquiries(inqData.data || []);
      }
      if (prodRes.ok) {
        const prodData = await prodRes.json();
        setProducts(prodData.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setLoading(false);
    }
  }, [apiUrl, locale, router]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    router.push(`/${locale}/admin/login`);
  };

  const markAsRead = async (id: string) => {
    const token = getToken();
    try {
      await fetch(`${apiUrl}/api/inquiries/${id}/read`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      });
      setInquiries((prev) =>
        prev.map((inq) => (inq._id === id ? { ...inq, isRead: true } : inq))
      );
    } catch (err) {
      console.error("Failed to mark as read:", err);
    }
  };

  const deleteInquiry = async (id: string) => {
    const token = getToken();
    try {
      await fetch(`${apiUrl}/api/inquiries/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setInquiries((prev) => prev.filter((inq) => inq._id !== id));
    } catch (err) {
      console.error("Failed to delete:", err);
    }
  };

  const tabs = [
    { key: "dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
    { key: "inquiries" as const, label: "Inquiries", icon: MessageSquare },
    { key: "products" as const, label: "Products", icon: Package },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-emerald-dark flex items-center justify-center">
        <div className="text-gold text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Sidebar */}
      <aside className="w-64 bg-emerald-dark text-white flex flex-col shrink-0">
        <div className="p-6 border-b border-white/5">
          <Link href={`/${locale}`}>
            <Image
              src="/images/logo.png"
              alt="TMA Agricultural"
              width={140}
              height={48}
              className="h-10 w-auto"
            />
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm rounded-sm transition-colors ${
                activeTab === tab.key
                  ? "bg-gold/10 text-gold"
                  : "text-white/50 hover:text-white hover:bg-white/5"
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-white/50 hover:text-red-400 transition-colors"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Dashboard */}
          {activeTab === "dashboard" && (
            <div>
              <h1 className="text-2xl font-bold text-dark-text mb-8" style={{ fontFamily: "var(--font-heading)" }}>
                Dashboard
              </h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                <div className="p-6 bg-white border border-emerald-dark/5 rounded-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                      <MessageSquare size={20} className="text-gold" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-dark-text">{inquiries.length}</div>
                      <div className="text-sm text-dark-text/50">Total Inquiries</div>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-white border border-emerald-dark/5 rounded-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-luxury-green/10 flex items-center justify-center">
                      <Package size={20} className="text-luxury-green" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-dark-text">{products.length}</div>
                      <div className="text-sm text-dark-text/50">Products</div>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-white border border-emerald-dark/5 rounded-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                      <Mail size={20} className="text-gold" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-dark-text">
                        {inquiries.filter((i) => !i.isRead).length}
                      </div>
                      <div className="text-sm text-dark-text/50">Unread</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Inquiries */}
              <h2 className="text-lg font-semibold text-dark-text mb-4">Recent Inquiries</h2>
              <div className="bg-white border border-emerald-dark/5 rounded-sm overflow-hidden">
                {inquiries.length === 0 ? (
                  <div className="p-8 text-center text-dark-text/40">No inquiries yet</div>
                ) : (
                  <div className="divide-y divide-emerald-dark/5">
                    {inquiries.slice(0, 5).map((inq) => (
                      <div key={inq._id} className="p-4 flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-dark-text text-sm">{inq.name}</span>
                            {!inq.isRead && (
                              <span className="px-2 py-0.5 bg-gold/10 text-gold text-xs rounded-full">New</span>
                            )}
                          </div>
                          <div className="text-xs text-dark-text/40 mt-1">{inq.email}</div>
                        </div>
                        <div className="text-xs text-dark-text/30">
                          {new Date(inq.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Inquiries Tab */}
          {activeTab === "inquiries" && (
            <div>
              <h1 className="text-2xl font-bold text-dark-text mb-8" style={{ fontFamily: "var(--font-heading)" }}>
                Inquiries
              </h1>
              <div className="bg-white border border-emerald-dark/5 rounded-sm overflow-hidden">
                {inquiries.length === 0 ? (
                  <div className="p-12 text-center text-dark-text/40">No inquiries yet</div>
                ) : (
                  <div className="divide-y divide-emerald-dark/5">
                    {inquiries.map((inq) => (
                      <div key={inq._id} className={`p-6 ${!inq.isRead ? "bg-gold/[0.02]" : ""}`}>
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-dark-text">{inq.name}</span>
                              {inq.company && (
                                <span className="text-dark-text/40 text-sm">— {inq.company}</span>
                              )}
                              {!inq.isRead && (
                                <span className="px-2 py-0.5 bg-gold/10 text-gold text-xs rounded-full">New</span>
                              )}
                            </div>
                            <div className="text-xs text-dark-text/40">{inq.email} · {inq.phone}</div>
                            {inq.product && (
                              <div className="text-xs text-luxury-green mt-1">Product: {inq.product}</div>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            {!inq.isRead && (
                              <button
                                onClick={() => markAsRead(inq._id)}
                                className="p-2 text-dark-text/30 hover:text-gold transition-colors"
                                title="Mark as read"
                              >
                                <Eye size={16} />
                              </button>
                            )}
                            <button
                              onClick={() => deleteInquiry(inq._id)}
                              className="p-2 text-dark-text/30 hover:text-red-500 transition-colors"
                              title="Delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                        <p className="text-dark-text/60 text-sm leading-relaxed">{inq.message}</p>
                        <div className="text-xs text-dark-text/30 mt-2">
                          {new Date(inq.createdAt).toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Products Tab */}
          {activeTab === "products" && (
            <div>
              <h1 className="text-2xl font-bold text-dark-text mb-8" style={{ fontFamily: "var(--font-heading)" }}>
                Products
              </h1>
              <div className="bg-white border border-emerald-dark/5 rounded-sm overflow-hidden">
                <table className="w-full">
                  <thead className="bg-emerald-dark/[0.02] border-b border-emerald-dark/5">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-dark-text/50 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-dark-text/50 uppercase tracking-wider">Arabic</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-dark-text/50 uppercase tracking-wider">Slug</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-dark-text/50 uppercase tracking-wider">Category</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-dark/5">
                    {(products as Array<{ _id: string; name: string; nameAr: string; slug: string; category: string }>).map((prod) => (
                      <tr key={prod._id} className="hover:bg-emerald-dark/[0.01]">
                        <td className="px-6 py-4 text-sm text-dark-text font-medium">{prod.name}</td>
                        <td className="px-6 py-4 text-sm text-dark-text/60">{prod.nameAr}</td>
                        <td className="px-6 py-4 text-sm text-dark-text/40">{prod.slug}</td>
                        <td className="px-6 py-4 text-sm text-dark-text/40 capitalize">{prod.category}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
