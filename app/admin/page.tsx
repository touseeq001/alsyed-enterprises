"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { apiFetch } from "@/app/lib/api";

interface ServiceItem {
  _id: string;
  title: string;
  description: string;
  category: string;
  pricing: string;
  features: string[];
  image: string;
  isActive: boolean;
}

interface RequestItem {
  _id: string;
  service: string;
  status: string;
  description: string;
  address: string;
  phone: string;
  preferredDate: string;
  customer: { _id?: string; name: string; email: string; phone: string; address?: string };
  assignedWorker?: { _id?: string; name: string };
}

interface WorkerItem {
  _id: string;
  name: string;
  phone: string;
  skills: string[];
  location: string;
  availability: string;
}

interface ReviewItem {
  _id: string;
  service: string;
  comment: string;
  rating: number;
  approved: boolean;
  customer: { name: string };
}

interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export default function AdminPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [workers, setWorkers] = useState<WorkerItem[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [approvedReviews, setApprovedReviews] = useState<ReviewItem[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>({});
  const [token, setToken] = useState<string | null>(null);
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [serviceSearch, setServiceSearch] = useState("");
  const [requestSearch, setRequestSearch] = useState("");
  const [requestStatusFilter, setRequestStatusFilter] = useState("All");
  const [workerSearch, setWorkerSearch] = useState("");
  const [serviceForm, setServiceForm] = useState({ title: "", description: "", category: "", pricing: "", features: "", image: "" });
  const [categoryForm, setCategoryForm] = useState({ name: "", slug: "", image: "" });
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [workerForm, setWorkerForm] = useState({ name: "", phone: "", skills: "", location: "", availability: "Available" });
  const [editingWorkerId, setEditingWorkerId] = useState<string | null>(null);
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [adminLoginForm, setAdminLoginForm] = useState({ email: "", password: "" });

  const loadData = async (providedToken?: string | null) => {
    const storedToken = providedToken ?? localStorage.getItem("alsyedToken");
    const storedUser = localStorage.getItem("alsyedUser");
    setToken(storedToken);
    setAuthUser(storedUser ? JSON.parse(storedUser) : null);

    if (!storedToken) {
      setMessage("Please log in as an admin to manage the platform.");
      return;
    }

    setIsLoading(true);
    try {
const [servicesData, requestsData, workersData, reviewsData, customersData, categoriesData, analyticsData, contactsData, approvedReviewsData] = await Promise.all([        apiFetch("/api/services"),
        apiFetch("/api/requests", { headers: { Authorization: `Bearer ${storedToken}` } }),
        apiFetch("/api/workers", { headers: { Authorization: `Bearer ${storedToken}` } }),
        apiFetch("/api/reviews/pending", { headers: { Authorization: `Bearer ${storedToken}` } }),
        apiFetch("/api/auth/customers", { headers: { Authorization: `Bearer ${storedToken}` } }),
        apiFetch("/api/categories"),
        apiFetch("/api/analytics", { headers: { Authorization: `Bearer ${storedToken}` } }),
        apiFetch("/api/contact", { headers: { Authorization: `Bearer ${storedToken}` } }),
        apiFetch("/api/reviews"),
      ]);

      setServices(servicesData.services || []);
      setRequests(requestsData.requests || []);
      setWorkers(workersData.workers || []);
      setReviews(reviewsData.reviews || []);
      setApprovedReviews(approvedReviewsData.reviews || []);
      setCustomers(customersData.customers || []);
      setCategories(categoriesData.categories || []);
      setAnalytics(analyticsData.analytics || {});
      setContacts(contactsData.contacts || []);
      setMessage("");
      if (!selectedRequestId && (requestsData.requests || []).length) {
        setSelectedRequestId((requestsData.requests || [])[0]._id);
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to load admin dashboard");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const stats = useMemo(() => [
    { label: "Customers", value: analytics.totalCustomers ?? customers.length },
    { label: "Services", value: analytics.totalServices ?? services.length },
    { label: "Requests", value: analytics.totalRequests ?? requests.length },
    { label: "Reviews", value: analytics.reviewsCount ?? reviews.length },
    { label: "Completed", value: analytics.completedJobs ?? requests.filter((request) => request.status === "Completed").length },
    { label: "Avg Rating", value: analytics.averageRatings ?? "0.0" },
  ], [analytics, customers.length, services.length, requests, reviews.length]);

  const categoryOptions = useMemo(() => Array.from(new Set(services.map((service) => service.category).filter(Boolean))), [services]);

  const filteredServices = useMemo(() => {
    const search = serviceSearch.toLowerCase();
    return services.filter((service) => {
      const text = `${service.title} ${service.category} ${service.description}`.toLowerCase();
      return text.includes(search);
    });
  }, [services, serviceSearch]);

  const filteredRequests = useMemo(() => {
    const search = requestSearch.toLowerCase();
    return requests.filter((request) => {
      const matchesStatus = requestStatusFilter === "All" || request.status === requestStatusFilter;
      const text = `${request.service} ${request.customer?.name || ""} ${request.description}`.toLowerCase();
      return matchesStatus && text.includes(search);
    });
  }, [requests, requestSearch, requestStatusFilter]);

  const filteredWorkers = useMemo(() => {
    const search = workerSearch.toLowerCase();
    return workers.filter((worker) => {
      const text = `${worker.name} ${worker.skills.join(" ")} ${worker.location}`.toLowerCase();
      return text.includes(search);
    });
  }, [workers, workerSearch]);

  const selectedRequest = useMemo(() => requests.find((request) => request._id === selectedRequestId) || null, [requests, selectedRequestId]);

  const handleAdminLogin = async (event: FormEvent) => {
    event.preventDefault();
    setIsSaving(true);
    setMessage("");
    try {
      const data = await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ ...adminLoginForm, isAdmin: true }),
      });
      if (data.user?.role !== "admin" && data.user?.role !== "superadmin") {
        throw new Error("Admin access required");
      }
      localStorage.setItem("alsyedToken", data.token);
      localStorage.setItem("alsyedUser", JSON.stringify(data.user));
      setToken(data.token);
      setAuthUser(data.user);
      await loadData(data.token);
      setMessage("Admin login successful.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Admin login failed");
    } finally {
      setIsSaving(false);
    }
  };

  const resetServiceForm = () => {
    setServiceForm({ title: "", description: "", category: "", pricing: "", features: "", image: "" });
    setEditingServiceId(null);
    setSelectedImage(null);
  };

  const handleCategorySubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!token) return;
    setIsSaving(true);
    try {
      const payload = {
        name: categoryForm.name,
        slug: categoryForm.slug || categoryForm.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
        image: categoryForm.image,
      };
      await apiFetch("/api/categories", { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(payload) });
      setCategoryForm({ name: "", slug: "", image: "" });
      await loadData(token);
      setMessage("Category created successfully.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Category save failed");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!token || !window.confirm("Delete this category?")) return;
    setIsSaving(true);
    try {
      await apiFetch(`/api/categories/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      await loadData(token);
      setMessage("Category deleted successfully.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Category deletion failed");
    } finally {
      setIsSaving(false);
    }
  };

  const handleServiceSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!token) return;
    setIsSaving(true);
    try {
      const payload = {
        ...serviceForm,
        features: serviceForm.features.split(",").map((item) => item.trim()).filter(Boolean),
      };

      let response: any;
      if (editingServiceId) {
        response = await apiFetch(`/api/services/${editingServiceId}`, {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
          body: JSON.stringify(payload),
        });
      } else {
        response = await apiFetch("/api/services", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: JSON.stringify(payload),
        });
      }

      const serviceId = response.service?._id || response._id || editingServiceId;
      if (selectedImage && serviceId) {
        const formData = new FormData();
        formData.append("image", selectedImage);
        await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/services/${serviceId}/upload`, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        });
      }

      resetServiceForm();
      await loadData(token);
      setMessage(editingServiceId ? "Service updated successfully." : "Service created successfully.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Service save failed");
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditService = (service: ServiceItem) => {
    setEditingServiceId(service._id);
    setServiceForm({
      title: service.title,
      description: service.description,
      category: service.category,
      pricing: service.pricing || "",
      features: service.features.join(", "),
      image: service.image || "",
    });
    setSelectedImage(null);
    setActiveTab("services");
  };

  const handleDeleteService = async (id: string) => {
    if (!token || !window.confirm("Delete this service?")) return;
    setIsSaving(true);
    try {
      await apiFetch(`/api/services/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      await loadData(token);
      setMessage("Service deleted successfully.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Service deletion failed");
    } finally {
      setIsSaving(false);
    }
  };

  const handleStatusUpdate = async (id: string, status: string) => {
    if (!token) return;
    setIsSaving(true);
    try {
      await apiFetch(`/api/requests/${id}`, { method: "PUT", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ status }) });
      await loadData(token);
      setMessage(`Request status updated to ${status}.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Status update failed");
    } finally {
      setIsSaving(false);
    }
  };

  const handleAssignWorker = async (id: string, workerId: string) => {
    if (!token || !workerId || !window.confirm("Assign this worker to the selected request?")) return;
    setIsSaving(true);
    try {
      await apiFetch(`/api/requests/${id}/assign`, { method: "PUT", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ workerId }) });
      await loadData(token);
      setMessage("Worker assigned successfully.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Worker assignment failed");
    } finally {
      setIsSaving(false);
    }
  };

  const handleWorkerSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!token) return;
    setIsSaving(true);
    try {
      const payload = {
        ...workerForm,
        skills: workerForm.skills.split(",").map((item) => item.trim()).filter(Boolean),
      };
      if (editingWorkerId) {
        await apiFetch(`/api/workers/${editingWorkerId}`, { method: "PUT", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(payload) });
      } else {
        await apiFetch("/api/workers", { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(payload) });
      }
      setWorkerForm({ name: "", phone: "", skills: "", location: "", availability: "Available" });
      setEditingWorkerId(null);

      await loadData(token);
      setMessage(editingWorkerId ? "Worker updated successfully." : "Worker created successfully.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Worker save failed");
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditWorker = (worker: WorkerItem) => {
    setEditingWorkerId(worker._id);
    setWorkerForm({ name: worker.name, phone: worker.phone, skills: worker.skills.join(", "), location: worker.location, availability: worker.availability });
    setActiveTab("workers");
  };

  const handleDeleteWorker = async (id: string) => {
    if (!token || !window.confirm("Delete this worker?")) return;
    setIsSaving(true);
    try {
      await apiFetch(`/api/workers/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      await loadData(token);
      setMessage("Worker deleted successfully.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Worker deletion failed");
    } finally {
      setIsSaving(false);
    }
  };
  const handleDeleteContact = async (id: string) => {
  if ( ! token || !confirm("Delete this message?")) return;
  try {
    await apiFetch(`/api/contact/${id}`, { method: "DELETE" , headers:{ Authorization: `Bearer ${token}`}});
    setContacts((prev) => prev.filter((c) => c._id !== id));
    setMessage("Message deleted.");
  } catch (error) {
    setMessage(error instanceof Error ? error.message : "Delete failed.");
  }
};
const handleDeleteRequest = async (id: string) => {
  if (!token || !confirm("Delete this request?")) return;
  try {
    await apiFetch(`/api/requests/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    await loadData(token);
    setMessage("Request deleted.");
  } catch (error) {
    setMessage(error instanceof Error ? error.message : "Delete failed.");
  }
};

  const handleApproveReview = async (id: string) => {
    if (!token) return;
    setIsSaving(true);
    try {
      await apiFetch(`/api/reviews/${id}/approve`, { method: "PUT", headers: { Authorization: `Bearer ${token}` } });
      await loadData(token);
      setMessage("Review approved.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Review approval failed");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!token || !window.confirm("Delete this review?")) return;
    setIsSaving(true);
    try {
      await apiFetch(`/api/reviews/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      await loadData(token);
      setMessage("Review deleted successfully.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Review deletion failed");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-400">Admin Dashboard</p>
            <h1 className="mt-3 text-3xl leading-tight sm:text-4xl font-semibold text-white">Professional business operations</h1>
          </div>
          <div className="flex items-center gap-3">
            {authUser ? <span className="rounded-full whitespace-nowrap text-center bg-sky-500 px-4 py-2 text-sm font-semibold text-white">{authUser.name}</span> : null}
            <Link href="/" className="rounded-full whitespace-nowrap text-center bg-sky-500 px-4 py-2 text-sm font-semibold text-white">Back to site</Link>
       {token &&(     <button onClick={() => { localStorage.removeItem("alsyedToken"); localStorage.removeItem("alsyedUser"); window.location.reload(); }} className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white">Logout</button>)}
          </div>
        </div>

        {message ? <p className="mt-6 text-sm text-amber-400">{message}</p> : null}

        {!token ? (
          <div className="mt-10 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-black/30">
            <h2 className="text-2xl font-semibold text-white">Admin login</h2>
            <p className="mt-3 text-slate-400">Sign in with your admin credentials to access the operations dashboard.</p>
            <form onSubmit={handleAdminLogin} className="mt-8 grid gap-4 md:grid-cols-2">
              <input value={adminLoginForm.email} onChange={(e) => setAdminLoginForm({ ...adminLoginForm, email: e.target.value })} placeholder="Admin email" type="email" className="w-full min-w-0 rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" required />
              <input value={adminLoginForm.password} onChange={(e) => setAdminLoginForm({ ...adminLoginForm, password: e.target.value })} placeholder="Password" type="password" className="w-full min-w-0 rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" required />
              <button type="submit" disabled={isSaving} className="w-full rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-50 md:col-span-2">{isSaving ? "Signing in..." : "Login"}</button>
            </form>
          </div>
        ) : (
          <>
            <div className="mt-8 flex flex-wrap gap-3">
              {['dashboard', 'services', 'requests', 'workers', 'reviews', 'contacts'].map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`rounded-full px-4 py-2 text-sm font-semibold ${activeTab === tab ? 'bg-sky-500 text-slate-950' : 'bg-slate-900 text-slate-300'}`}>{tab.charAt(0).toUpperCase() + tab.slice(1)}</button>
              ))}
            </div>

            {activeTab === 'dashboard' && (
              <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6 shadow-lg shadow-black/10">
                    <p className="text-sm text-slate-400">{stat.label}</p>
                    <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
                  </div>
                ))}
              </div> 
            )}

            {activeTab === 'services' && (
              <div className="mt-10 grid grid-cols-1 gap-8 xl:grid-cols-[0.8fr_1.2fr]">
                <div className="min-w-0 space-y-6">
                  <form onSubmit={handleServiceSubmit} className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-semibold text-white">{editingServiceId ? "Edit service" : "Create service"}</h2>
                      {editingServiceId ? <button type="button" onClick={resetServiceForm} className="text-sm text-slate-400">Cancel</button> : null}
                    </div>
                    <input value={serviceForm.title} onChange={(e) => setServiceForm((prev) => ({ ...prev, title: e.target.value }))} placeholder="Service title" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" required />
                    <textarea value={serviceForm.description} onChange={(e) => setServiceForm((prev) => ({ ...prev, description: e.target.value }))} placeholder="Description" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" required />
                    <div className="flex flex-wrap gap-2">
                      {categoryOptions.map((category) => (
                        <button key={category} type="button" onClick={() => setServiceForm((prev) => ({ ...prev, category }))} className="rounded-full border border-slate-700 px-3 py-2 text-xs text-slate-300">{category}</button>
                      ))}
                    </div>
                    <input value={serviceForm.category} onChange={(e) => setServiceForm((prev) => ({ ...prev, category: e.target.value }))} placeholder="Category" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" />
                    <input value={serviceForm.pricing} onChange={(e) => setServiceForm((prev) => ({ ...prev, pricing: e.target.value }))} placeholder="Pricing" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" />
                    <input value={serviceForm.features} onChange={(e) => setServiceForm((prev) => ({ ...prev, features: e.target.value }))} placeholder="Features (comma separated)" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" />
                    <input type="file" accept="image/*" onChange={(e) => setSelectedImage(e.target.files?.[0] || null)} className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" />
                    <input value={serviceForm.image} onChange={(e) => setServiceForm((prev) => ({ ...prev, image: e.target.value }))} placeholder="Or use image URL" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" />
                    <button type="submit" disabled={isSaving} className="w-full rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-50">{isSaving ? "Saving..." : editingServiceId ? "Update service" : "Create service"}</button>
                  </form>

                  <form onSubmit={handleCategorySubmit} className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6 space-y-4">
                    <h2 className="text-xl font-semibold text-white">Manage categories</h2>
                    <input value={categoryForm.name} onChange={(e) => setCategoryForm((prev) => ({ ...prev, name: e.target.value }))} placeholder="Category name" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" required />
                    <input value={categoryForm.slug} onChange={(e) => setCategoryForm((prev) => ({ ...prev, slug: e.target.value }))} placeholder="Slug (optional)" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" />
                    <input value={categoryForm.image} onChange={(e) => setCategoryForm((prev) => ({ ...prev, image: e.target.value }))} placeholder="Image URL" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" />
                    <button type="submit" disabled={isSaving} className="w-full rounded-full bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-900 disabled:opacity-50">{isSaving ? "Saving..." : "Add category"}</button>
                    <div className="flex flex-wrap gap-2">
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
  {categories.map((category) => (
    <div
      key={category._id}
      className="rounded-xl overflow-hidden border border-slate-700 bg-slate-950"
    >
{category.image &&(      <img
        src={category.image}
        alt={category.name}
        className="h-32 w-full object-cover"
      />)}
    <div className="p-3">
        <h3 className="text-white font-semibold">
          {category.name}
        </h3>
      </div>
        <div className="pb-3 flex flex-wrap justify-center gap-2">

<button type="button" onClick={async () => { const name = prompt("Category name", category.name); if (!name) return; await apiFetch(`/api/categories/${category._id}`, { method: "PUT", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ name, slug: name.toLowerCase().replaceAll(" ", "-"), image: category.image || "" }) }); loadData(token); }} className=" rounded-full border border-slate-700 px-3 py-2 text-xs">Edit</button>
<button type="button" onClick={() => handleDeleteCategory(category._id)} className="rounded-full border border-red-500/30 px-3 py-2 text-xs text-red-600">Delete</button>
</div>
      
    </div>
  ))}
</div>
                      
                    </div>
                  </form>
                </div>

               <div className="min-w-0 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-xl font-semibold text-white">Service catalog</h2>
                    <input value={serviceSearch} onChange={(e) => setServiceSearch(e.target.value)} placeholder="Search services" className="w-full min-w-0 sm:w-64 rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" />
                  </div>
                  <div className="mt-6 overflow-x-auto">
                    <table className="min-w-full text-left text-sm">
                      <thead className="text-slate-400">
                        <tr>
                          <th className="pb-3">Service</th>
                          <th className="hidden pb-3 sm:table-cell">Category</th>
                          <th className="hidden pb-3 sm:table-cell">Pricing</th>
                          <th className="pb-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {isLoading ? (<tr><td colSpan={4} className="py-6 text-slate-400">Loading services...</td></tr>) : filteredServices.map((service) => (
                          <tr key={service._id} className="border-t border-slate-800 text-slate-300">
                            <td className="py-3 pr-3"><div className="font-semibold text-white">{service.title}</div><div className="text-xs text-slate-500">{service.description}</div></td>
                            <td className="hidden py-3 pr-3 sm:table-cell">{service.category}</td>
                            <td className="hidden py-3 pr-3 sm:table-cell">{service.pricing || "—"}</td>
                            <td className="py-3">
                              <div className="flex flex-wrap gap-2">
                                <button onClick={() => handleEditService(service)} className="rounded-full border border-slate-700 px-3 py-2 text-xs">Edit</button>
                                <button onClick={() => handleDeleteService(service._id)} className="rounded-full border border-red-500/30 px-3 py-2 text-xs text-red-400">Delete</button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'requests' && (
              <div className="mt-10 grid grid-cols-1 gap-8 xl:grid-cols-[1.2fr_0.8fr]">
                <div className="min-w-0 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-xl font-semibold text-white">Service requests</h2>
                    <div className="flex flex-wrap gap-3">
                      <input value={requestSearch} onChange={(e) => setRequestSearch(e.target.value)} placeholder="Search requests" className="w-full min-w-0 sm:w-auto rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" />
                      <select value={requestStatusFilter} onChange={(e) => setRequestStatusFilter(e.target.value)} className="w-full min-w-0 sm:w-auto rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white">
                        <option value="All">All statuses</option>
                        {['Pending','Accepted','Worker Assigned','In Progress','Completed','Cancelled'].map((status) => <option key={status} value={status}>{status}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="mt-6 overflow-x-auto">
                    <table className="min-w-full text-left text-sm">
                      <thead className="text-slate-400">
                        <tr>
                          <th className="pb-3">Customer</th>
                          <th className="hidden sm:table-cell pb-3">Service</th>
                          <th className="pb-3">Status</th>
                          <th className="pb-3">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredRequests.map((request) => (
                          <tr key={request._id} className="border-t border-slate-800 text-slate-300">
                            <td className="py-3 pr-3 max-w-[110px] break-words"><div className="font-semibold text-white">{request.customer?.name || "Customer"}</div><div className="text-xs text-slate-500">{request.phone}</div></td>
                            <td className="hidden sm:table-cell py-3 pr-3">{request.service}</td>
                            <td className="py-3 pr-3"><span className="inline-block leading-tight text-center rounded-full bg-sky-500/10 px-1 py-1 text-[10px] uppercase tracking-normal text-sky-300">{request.status}</span></td>
                            <td className="py-3">
                              <button onClick={() => setSelectedRequestId(request._id)} className="rounded-full border border-slate-700 px-2 py-2 text-xs">Details</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="min-w-0 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6">
                  {selectedRequest ? (
                    <>
                      <h2 className="text-xl font-semibold text-white">Request details</h2>
                      <div className="mt-6 space-y-4 text-sm text-slate-300">
                        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                          <p className="font-semibold text-white">{selectedRequest.service}</p>
                          <p className="mt-2">{selectedRequest.description}</p>
                          <p className="mt-2 text-slate-400">Preferred date: {selectedRequest.preferredDate || "—"}</p>
                        </div>
                        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                          <p className="font-semibold text-white">Customer details</p>
                          <p className="mt-2">Name: {selectedRequest.customer?.name || "—"}</p>
                          <p className="mt-2">Email: {selectedRequest.customer?.email || "—"}</p>
                          <p className="mt-2">Phone: {selectedRequest.customer?.phone || "—"}</p>
                          <p className="mt-2">Address: {selectedRequest.customer?.address || selectedRequest.address || "—"}</p>
                        </div>
                        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                          <label className="text-sm text-slate-400">Update status</label>
                          <select value={selectedRequest.status} onChange={(e) => handleStatusUpdate(selectedRequest._id, e.target.value)} className="mt-3 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white">
                            {['Pending','Accepted','Worker Assigned','In Progress','Completed','Cancelled'].map((status) => <option key={status} value={status}>{status}</option>)}
                          </select>
                        </div>
                        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                          <label className="text-sm text-slate-400">Assign worker</label>
                          <select defaultValue="" onChange={(e) => handleAssignWorker(selectedRequest._id, e.target.value)} className="mt-3 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white">
                            <option value="">Select worker</option>
                            {workers.map((worker) => <option key={worker._id} value={worker._id}>{worker.name} — {worker.skills.join(", ")}</option>)}
                          </select>
                        </div>
                      </div>
                      {(selectedRequest.status === "Completed" || selectedRequest.status === "Cancelled") && (
  <button
    type="button"
    onClick={() => handleDeleteRequest(selectedRequest._id)}
    className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500"
  >
    Delete request
  </button>
)}
                    </>
                  ) : <p className="text-slate-400">Select a request to view full details.</p>}
                </div>
              </div>
            )}

            {activeTab === 'workers' && (
              <div className="mt-10 grid grid-cols-1 gap-8 xl:grid-cols-[0.8fr_1.2fr]">
                <form onSubmit={handleWorkerSubmit} className="min-w-0 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-white">{editingWorkerId ? "Edit worker" : "Add worker"}</h2>
                    {editingWorkerId ? <button type="button" onClick={() => { setEditingWorkerId(null); setWorkerForm({ name: "", phone: "", skills: "", location: "", availability: "Available" }); }} className="text-sm text-slate-400">Cancel</button> : null}
                  </div>
                  <input value={workerForm.name} onChange={(e) => setWorkerForm((prev) => ({ ...prev, name: e.target.value }))} placeholder="Worker name" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" required />
                  <input value={workerForm.phone} onChange={(e) => setWorkerForm((prev) => ({ ...prev, phone: e.target.value }))} placeholder="Phone" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" required />
                  <input value={workerForm.skills} onChange={(e) => setWorkerForm((prev) => ({ ...prev, skills: e.target.value }))} placeholder="Skills (comma separated)" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" />
                  <input value={workerForm.location} onChange={(e) => setWorkerForm((prev) => ({ ...prev, location: e.target.value }))} placeholder="Location" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" />
                  <input value={workerForm.availability} onChange={(e) => setWorkerForm((prev) => ({ ...prev, availability: e.target.value }))} placeholder="Availability" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" />
                  <button type="submit" disabled={isSaving} className="w-full rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-50">{isSaving ? "Saving..." : editingWorkerId ? "Update worker" : "Create worker"}</button>
                </form>

                <div className=" min-w-0 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-xl font-semibold text-white">Worker roster</h2>
                    <input value={workerSearch} onChange={(e) => setWorkerSearch(e.target.value)} placeholder="Search workers" className=" w-full min-w-0 sm:w-64 rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" />
                  </div>
                  <div className="mt-6 space-y-3">
                    {filteredWorkers.map((worker) => {
                      const assignedJobs = requests.filter((request) => request.assignedWorker?._id === worker._id);
                      return (
                        <div key={worker._id} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <p className="font-semibold text-white">{worker.name}</p>
                              <p className="mt-1 text-sm text-slate-400">Skills: {worker.skills.join(", ")}</p>
                              <p className="mt-1 text-sm text-slate-400">Availability: {worker.availability}</p>
                            </div>
                            <div className="flex gap-2">
                              <button onClick={() => handleEditWorker(worker)} className="rounded-full border border-slate-700 px-3 py-2 text-xs">Edit</button>
                              <button onClick={() => handleDeleteWorker(worker._id)} className="rounded-full border border-red-500/30 px-3 py-2 text-xs text-red-400">Delete</button>
                            </div>
                          </div>
                          <div className="mt-3 text-xs text-slate-500">
                            Assigned jobs: {assignedJobs.length} {assignedJobs.length ? `(${assignedJobs.map((job) => job.service).join(", ")})` : "—"}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="mt-10 min-w-0 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6">
                <h2 className="text-xl font-semibold text-white">Pending customer reviews</h2>
                <div className="mt-6 space-y-4">
                  {reviews.map((review) => (
                    <div key={review._id} className="min-w-0 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-white">{review.service}</p>
                          <p className="mt-1 text-sm text-slate-400">{review.customer?.name || "Customer"}</p>
                        </div>
                        <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">{review.rating}/5</span>
                      </div>
                      <p className="mt-3 text-sm text-slate-400">{review.comment}</p>
                      <div className="mt-4 flex gap-2">
                        <button onClick={() => handleApproveReview(review._id)} className="rounded-full bg-sky-500 px-3 py-2 text-sm font-semibold text-slate-950">Approve</button>
                        <button onClick={() => handleDeleteReview(review._id)} className="rounded-full border border-red-500/30 px-3 py-2 text-sm text-red-400">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
                <h3 className="mt-8 text-xl font-semibold text-white">Approved reviews</h3>
                {approvedReviews.map((review) => (
                  <div key={review._id} className="mt-4 rounded-2xl border border-slate-800 p-4">
                    <p className="text-white">{review.comment}</p>
                    <button onClick={() => handleDeleteReview(review._id)} className="mt-3 rounded-full bg-red-600 px-4 py-2 text-white">Delete</button>
                    </div>
                ))}
              </div>
            )}
            {activeTab === 'contacts' && (
  <div className="mt-10 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6">
    <h2 className="text-xl font-semibold text-white">
      Customer Messages
    </h2>

    <div className="mt-6 space-y-4">
      {contacts.length === 0 ? (
        <p className="text-slate-400">
          No messages found.
        </p>
      ) : (
        contacts.map((contact) => (
          <div
            key={contact._id}
            className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"
          >
            <h3 className="font-semibold text-white">
              {contact.name}
            </h3>

            <p className="text-sm text-slate-400">
              Email: {contact.email}
            </p>

            <p className="text-sm text-slate-400">
              Phone: {contact.phone || "—"}
            </p>

            <p className="mt-3 text-white">
              {contact.message}
            </p>
            <button
  type="button"
  onClick={() => handleDeleteContact(contact._id)}
  className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500"
>
  Delete
</button>
          </div>
        ))
      )}
    </div>
  </div>
)}
          </>
        )}
      </section>
      <Footer />
    </main>
  );
}
