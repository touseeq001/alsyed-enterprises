"use client";

import { useEffect, useState, type FormEvent } from "react";
import Footer from '@/app/components/Footer';
import Navbar from '@/app/components/Navbar';
import { apiFetch } from '@/app/lib/api';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface RequestItem {
  _id: string;
  service: string;
  status: string;
  description: string;
  preferredDate: string;
  createdAt: string;
}

interface ServiceOption {
  _id: string;
  title: string;
  category: string;
}

export default function ProfilePage() {
  const [auth, setAuth] = useState<{ token?: string; user?: UserProfile }>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [services, setServices] = useState<ServiceOption[]>([]);
  const [requestService, setRequestService] = useState("");
  const [requestAddress, setRequestAddress] = useState("");
  const [requestPhone, setRequestPhone] = useState("");
  const [requestDescription, setRequestDescription] = useState("");
  const [requestDate, setRequestDate] = useState("");
  const [reviewService, setReviewService] = useState("");
  const [reviewRating, setReviewRating] = useState("5");
  const [reviewComment, setReviewComment] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);

  const fallbackServices = ["Solar Installation", "CCTV Installation", "Networking", "Internet Solutions", "Maintenance"];
  const serviceOptions = services.length > 0 ? services.map((service) => service.title) : fallbackServices;

  const loadRequests = async (token: string) => {
    try {
      const data = await apiFetch('/api/requests/mine', { headers: { Authorization: `Bearer ${token}` } });
      setRequests(data.requests || []);
    } catch (error) {
      console.error(error);
    }
  };

  const loadServices = async () => {
    try {
      const data = await apiFetch('/api/services');
      const list = data.services || [];
      setServices(list);
      if (list.length) {
        setRequestService(list[0].title);
        setReviewService(list[0].title);
      } else {
        setRequestService(fallbackServices[0]);
        setReviewService(fallbackServices[0]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const storedToken = localStorage.getItem('alsyedToken');
    const storedUser = localStorage.getItem('alsyedUser');
    if (storedToken && storedUser) {
      const user = JSON.parse(storedUser);
      setAuth({ token: storedToken, user });
      loadRequests(storedToken);
    }
    loadServices();
  }, []);

  const handleAuth = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setStatusMessage("");

    try {
      const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
      const payload = isRegister ? { name, email, password, phone } : { email, password };
      const data = await apiFetch(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      localStorage.setItem('alsyedToken', data.token);
      localStorage.setItem('alsyedUser', JSON.stringify(data.user));
      setAuth({ token: data.token, user: data.user });
      setRequestPhone(phone || data.user?.email || '');
      await loadRequests(data.token);
      setStatusMessage(isRegister ? 'Account created successfully.' : 'Welcome back.');
      setName('');
      setEmail('');
      setPassword('');
      setPhone('');
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRequest = async (event: FormEvent) => {
    event.preventDefault();
    if (!auth.token) return;
    setLoading(true);
    setStatusMessage('');

    try {
      await apiFetch('/api/requests', {
        method: 'POST',
        headers: { Authorization: `Bearer ${auth.token}` },
        body: JSON.stringify({
          service: requestService,
          address: requestAddress,
          phone: requestPhone || phone,
          description: requestDescription,
          preferredDate: requestDate,
        }),
      });

      setRequestAddress('');
      setRequestDescription('');
      setRequestDate('');
      setStatusMessage('Service request submitted successfully.');
      await loadRequests(auth.token);
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'Unable to submit request');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async (event: FormEvent) => {
    event.preventDefault();
    if (!auth.token) return;
    setLoading(true);
    setStatusMessage('');

    try {
      await apiFetch('/api/reviews', {
        method: 'POST',
        headers: { Authorization: `Bearer ${auth.token}` },
        body: JSON.stringify({
          service: reviewService,
          rating: Number(reviewRating),
          comment: reviewComment,
        }),
      });

      setReviewComment('');
      setReviewRating('5');
      setStatusMessage('Review submitted for approval.');
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'Unable to submit review');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('alsyedToken');
    localStorage.removeItem('alsyedUser');
    setAuth({});
    setRequests([]);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-10 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8">
              <h1 className="text-3xl font-semibold text-white">Customer portal</h1>
              <p className="mt-4 text-slate-400">Register or log in to view your service requests and track progress.</p>
              {!auth.user ? (
                <form onSubmit={handleAuth} className="mt-8 space-y-4">
                  {isRegister ? (
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" required />
                  ) : null}
                  <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" required />
                  <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" required />
                  {isRegister ? <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" /> : null}
                  <button type="submit" disabled={loading} className="w-full rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-50">{loading ? 'Please wait...' : isRegister ? 'Create account' : 'Login'}</button>
                  <button type="button" onClick={() => setIsRegister((value) => !value)} className="text-sm text-sky-400">{isRegister ? 'Already have an account? Login' : 'Need an account? Register'}</button>
                </form>
              ) : (
                <div className="mt-8 space-y-4">
                  <div className="rounded-2xl border border-slate-700 bg-slate-950/70 p-4">
                    <p className="text-sm text-slate-400">Signed in as</p>
                    <p className="mt-2 text-lg font-semibold text-white">{auth.user?.name}</p>
                    <p className="text-sm text-slate-400">{auth.user?.email}</p>
                  </div>
                  <button onClick={handleLogout} className="rounded-full border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200">Logout</button>
                </div>
              )}
              {statusMessage ? <p className="mt-4 text-sm text-emerald-400">{statusMessage}</p> : null}
            </div>

            {auth.user ? (
              <div className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-5 sm:p-8">
                <h2 className="text-2xl font-semibold text-white">Submit a service request</h2>
                <form onSubmit={handleCreateRequest} className="mt-6 space-y-4">
                  <select value={requestService} onChange={(e) => setRequestService(e.target.value)} className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white">
                    {serviceOptions.map((service) => <option key={service} value={service}>{service}</option>)}
                  </select>
                  <input value={requestAddress} onChange={(e) => setRequestAddress(e.target.value)} placeholder="Site address" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" required />
                  <input value={requestPhone} onChange={(e) => setRequestPhone(e.target.value)} placeholder="Phone number" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" required />
                  
                  <textarea value={requestDescription} onChange={(e) => setRequestDescription(e.target.value)} placeholder="Describe your requirements" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" rows={4} required />
                    <label className="block text-sm text-slate-300">Preferred date</label>
<input value={requestDate} onChange={(e) => setRequestDate(e.target.value)} type="date" className="w-full block appearance-none min-w-0 max-w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white [color-scheme:dark]" />                
  <button type="submit" disabled={loading} className="w-full rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-50">{loading ? 'Submitting...' : 'Submit request'}</button>
                </form>
              </div>
            ) : null}
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8">
              <h2 className="text-2xl font-semibold text-white">Your service requests</h2>
              <p className="mt-3 text-slate-400">Track each request and see its latest status.</p>
              <div className="mt-8 space-y-4">
                {requests.length === 0 ? (
                  <p className="text-slate-500">No requests yet. Submit your first service request from this portal.</p>
                ) : requests.map((request) => (
                  <div key={request._id} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold text-white">{request.service}</p>
                      <span className="rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-300">{request.status}</span>
                    </div>
                    <p className="mt-3 text-sm text-slate-400">{request.description}</p>
                    <p className="mt-2 text-xs text-slate-500">Preferred date: {request.preferredDate || 'Not specified'}</p>
                  </div>
                ))}
              </div>
            </div>

            {auth.user ? (
              <div className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8">
                <h2 className="text-2xl font-semibold text-white">Leave a review</h2>
                <form onSubmit={handleSubmitReview} className="mt-6 space-y-4">
                  <select value={reviewService} onChange={(e) => setReviewService(e.target.value)} className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white">
                    {serviceOptions.map((service) => <option key={service} value={service}>{service}</option>)}
                  </select>
                  <select value={reviewRating} onChange={(e) => setReviewRating(e.target.value)} className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white">
                    {[5,4,3,2,1].map((rating) => <option key={rating} value={rating}>{rating} star{rating > 1 ? 's' : ''}</option>)}
                  </select>
                  <textarea value={reviewComment} onChange={(e) => setReviewComment(e.target.value)} placeholder="Share your experience" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white" rows={4} required />
                  <button type="submit" disabled={loading} className="w-full rounded-full border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400 disabled:opacity-50">{loading ? 'Submitting...' : 'Submit review'}</button>
                </form>
              </div>
            ) : null}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
