import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, Award, Image, MessageSquare, ShieldAlert, CreditCard, Star, 
  Trash2, Plus, LogOut, Loader2, Sparkles, Send, Check, Mail, Phone, Calendar 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const Dashboard = () => {
  const { user, logout, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // Stats State
  const [stats, setStats] = useState({
    plansCount: 0,
    trainersCount: 0,
    galleryCount: 0,
    testimonialsCount: 0,
    messagesCount: 0,
  });

  // Data States
  const [plans, setPlans] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [messages, setMessages] = useState([]);
  
  // Loading & Operation States
  const [loading, setLoading] = useState(true);
  const [opLoading, setOpLoading] = useState(false);
  const [msgBanner, setMsgBanner] = useState({ type: null, text: '' });

  // Form States
  const [planForm, setPlanForm] = useState({ id: null, plan_name: '', price: '', duration: '', description: '', features: '' });
  const [trainerForm, setTrainerForm] = useState({ name: '', specialization: '', experience: '', bio: '', image: null });
  const [galleryForm, setGalleryForm] = useState({ caption: '', image: null });
  const [testimonialForm, setTestimonialForm] = useState({ name: '', review: '', rating: 5 });

  // Redirect if not authenticated/not admin
  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'admin')) {
      navigate('/admin');
    }
  }, [user, authLoading, navigate]);

  // Load all dashboard data
  const loadData = async () => {
    setLoading(true);
    try {
      const [pRes, tRes, gRes, testRes, mRes] = await Promise.all([
        api.get('/memberships'),
        api.get('/trainers'),
        api.get('/gallery'),
        api.get('/testimonials'),
        api.get('/contact'),
      ]);

      setPlans(pRes.data);
      setTrainers(tRes.data);
      setGallery(gRes.data);
      setTestimonials(testRes.data);
      setMessages(mRes.data);

      setStats({
        plansCount: pRes.data.length,
        trainersCount: tRes.data.length,
        galleryCount: gRes.data.length,
        testimonialsCount: testRes.data.length,
        messagesCount: mRes.data.length,
      });
    } catch (err) {
      showBanner('error', 'Error fetching dashboard metrics: ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === 'admin') {
      loadData();
    }
  }, [user]);

  const showBanner = (type, text) => {
    setMsgBanner({ type, text });
    setTimeout(() => setMsgBanner({ type: null, text: '' }), 5000);
  };

  // ─── Plan CRUD ─────────────────────────────────────────────
  const handlePlanSubmit = async (e) => {
    e.preventDefault();
    setOpLoading(true);
    try {
      // Split comma separated features into array
      const featuresArr = planForm.features
        .split(',')
        .map(f => f.trim())
        .filter(f => f.length > 0);

      const postData = {
        plan_name: planForm.plan_name,
        price: parseInt(planForm.price),
        duration: planForm.duration,
        description: planForm.description,
        features: featuresArr,
      };

      if (planForm.id) {
        await api.put(`/memberships/${planForm.id}`, postData);
        showBanner('success', 'Plan updated successfully!');
      } else {
        await api.post('/memberships', postData);
        showBanner('success', 'Membership plan created successfully!');
      }
      
      setPlanForm({ id: null, plan_name: '', price: '', duration: '', description: '', features: '' });
      loadData();
    } catch (err) {
      showBanner('error', err.response?.data?.error || 'Failed to save membership plan');
    } finally {
      setOpLoading(false);
    }
  };

  const handlePlanDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this membership plan?')) return;
    try {
      await api.delete(`/memberships/${id}`);
      showBanner('success', 'Plan deleted successfully.');
      loadData();
    } catch (err) {
      showBanner('error', 'Failed to delete membership plan.');
    }
  };

  // ─── Trainer CRUD ──────────────────────────────────────────
  const handleTrainerSubmit = async (e) => {
    e.preventDefault();
    if (!trainerForm.name) {
      showBanner('error', 'Trainer name is required.');
      return;
    }
    setOpLoading(true);
    try {
      const formData = new FormData();
      formData.append('name', trainerForm.name);
      formData.append('specialization', trainerForm.specialization);
      formData.append('experience', trainerForm.experience);
      formData.append('bio', trainerForm.bio);
      if (trainerForm.image) {
        formData.append('image', trainerForm.image);
      }

      await api.post('/trainers', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      showBanner('success', 'Trainer profile added!');
      setTrainerForm({ name: '', specialization: '', experience: '', bio: '', image: null });
      // Reset file input element
      const fileInput = document.getElementById('trainerImage');
      if (fileInput) fileInput.value = '';
      loadData();
    } catch (err) {
      showBanner('error', err.response?.data?.error || 'Failed to add trainer.');
    } finally {
      setOpLoading(false);
    }
  };

  const handleTrainerDelete = async (id) => {
    if (!window.confirm('Delete trainer profile? This deletes the trainer image file as well.')) return;
    try {
      await api.delete(`/trainers/${id}`);
      showBanner('success', 'Trainer profile deleted.');
      loadData();
    } catch (err) {
      showBanner('error', 'Failed to delete trainer.');
    }
  };

  // ─── Gallery CRUD ──────────────────────────────────────────
  const handleGallerySubmit = async (e) => {
    e.preventDefault();
    if (!galleryForm.image) {
      showBanner('error', 'Please choose a picture to upload.');
      return;
    }
    setOpLoading(true);
    try {
      const formData = new FormData();
      formData.append('caption', galleryForm.caption);
      formData.append('image', galleryForm.image);

      await api.post('/gallery', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      showBanner('success', 'Image uploaded to gallery!');
      setGalleryForm({ caption: '', image: null });
      const fileInput = document.getElementById('galleryImageInput');
      if (fileInput) fileInput.value = '';
      loadData();
    } catch (err) {
      showBanner('error', err.response?.data?.error || 'Failed to upload image.');
    } finally {
      setOpLoading(false);
    }
  };

  const handleGalleryDelete = async (id) => {
    if (!window.confirm('Remove this photo from the gallery?')) return;
    try {
      await api.delete(`/gallery/${id}`);
      showBanner('success', 'Image removed.');
      loadData();
    } catch (err) {
      showBanner('error', 'Failed to remove image.');
    }
  };

  // ─── Testimonials CRUD ─────────────────────────────────────
  const handleTestimonialSubmit = async (e) => {
    e.preventDefault();
    if (!testimonialForm.name || !testimonialForm.review) {
      showBanner('error', 'Name and review are required.');
      return;
    }
    setOpLoading(true);
    try {
      await api.post('/testimonials', testimonialForm);
      showBanner('success', 'Review added successfully.');
      setTestimonialForm({ name: '', review: '', rating: 5 });
      loadData();
    } catch (err) {
      showBanner('error', 'Failed to add review.');
    } finally {
      setOpLoading(false);
    }
  };

  const handleTestimonialDelete = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    try {
      await api.delete(`/testimonials/${id}`);
      showBanner('success', 'Review deleted.');
      loadData();
    } catch (err) {
      showBanner('error', 'Failed to delete review.');
    }
  };

  // ─── Messages Management ───────────────────────────────────
  const handleMessageDelete = async (id) => {
    if (!window.confirm('Delete this message entry?')) return;
    try {
      await api.delete(`/contact/${id}`);
      showBanner('success', 'Message deleted.');
      loadData();
    } catch (err) {
      showBanner('error', 'Failed to delete message.');
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gymGray-900">
        <Loader2 className="animate-spin text-gymRed h-10 w-10" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gymGray-900 pt-20 flex flex-col md:flex-row">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-gymGray-950 border-r border-gymGray-800 p-6 flex flex-col shrink-0">
        <div className="flex items-center gap-3 pb-6 border-b border-gymGray-850 mb-6">
          <div className="bg-gymRed/15 text-gymRed p-2 rounded-lg">
            <ShieldAlert size={20} />
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Management</h3>
            <span className="text-[10px] text-gray-500 font-semibold uppercase">Admin Panel</span>
          </div>
        </div>

        <nav className="space-y-1.5 flex-grow">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors uppercase tracking-wider ${
              activeTab === 'overview' ? 'bg-gymRed text-white' : 'text-gray-400 hover:bg-gymGray-800 hover:text-white'
            }`}
          >
            <Sparkles size={16} /> Overview
          </button>
          
          <button
            onClick={() => setActiveTab('memberships')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors uppercase tracking-wider ${
              activeTab === 'memberships' ? 'bg-gymRed text-white' : 'text-gray-400 hover:bg-gymGray-800 hover:text-white'
            }`}
          >
            <CreditCard size={16} /> Memberships
          </button>

          <button
            onClick={() => setActiveTab('trainers')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors uppercase tracking-wider ${
              activeTab === 'trainers' ? 'bg-gymRed text-white' : 'text-gray-400 hover:bg-gymGray-800 hover:text-white'
            }`}
          >
            <Award size={16} /> Trainers
          </button>

          <button
            onClick={() => setActiveTab('gallery')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors uppercase tracking-wider ${
              activeTab === 'gallery' ? 'bg-gymRed text-white' : 'text-gray-400 hover:bg-gymGray-800 hover:text-white'
            }`}
          >
            <Image size={16} /> Gallery
          </button>

          <button
            onClick={() => setActiveTab('testimonials')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors uppercase tracking-wider ${
              activeTab === 'testimonials' ? 'bg-gymRed text-white' : 'text-gray-400 hover:bg-gymGray-800 hover:text-white'
            }`}
          >
            <Star size={16} /> Testimonials
          </button>

          <button
            onClick={() => setActiveTab('messages')}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition-colors uppercase tracking-wider ${
              activeTab === 'messages' ? 'bg-gymRed text-white' : 'text-gray-400 hover:bg-gymGray-800 hover:text-white'
            }`}
          >
            <span className="flex items-center gap-3">
              <MessageSquare size={16} /> Messages
            </span>
            {stats.messagesCount > 0 && (
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${activeTab === 'messages' ? 'bg-white text-gymRed' : 'bg-gymRed text-white'}`}>
                {stats.messagesCount}
              </span>
            )}
          </button>
        </nav>

        <button
          onClick={logout}
          className="mt-6 w-full flex items-center justify-center gap-2 border border-gymGray-800 hover:border-gymRed/30 text-gray-400 hover:text-gymRed py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
        >
          <LogOut size={14} /> Sign Out
        </button>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-grow p-8 overflow-y-auto">
        
        {/* Banner Alert Notification */}
        {msgBanner.text && (
          <div className={`mb-8 p-4 rounded-xl flex items-center gap-3 text-sm border ${
            msgBanner.type === 'success' 
              ? 'bg-green-500/10 border-green-500/25 text-green-400' 
              : 'bg-gymRed/10 border-gymRed/25 text-gymRed'
          }`}>
            <Check size={18} />
            <span>{msgBanner.text}</span>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <Loader2 className="animate-spin text-gymRed h-12 w-12 mb-4" />
            <p className="text-sm">Fetching metrics and syncing database...</p>
          </div>
        ) : (
          <div>

            {/* TAB: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-8 animate-fade-in">
                <div className="flex justify-between items-center border-b border-gymGray-800 pb-4">
                  <div>
                    <h1 className="text-2xl font-bold text-white uppercase tracking-wider">Welcome Back, Admin</h1>
                    <p className="text-gray-400 text-xs mt-0.5 font-sans">Here's what's happening at Fitness Zone today</p>
                  </div>
                  <button 
                    onClick={loadData}
                    className="text-xs font-semibold bg-gymGray-800 hover:bg-gymGray-750 text-white px-4 py-2.5 rounded-lg border border-gymGray-700/60 transition-colors"
                  >
                    Sync Database
                  </button>
                </div>

                {/* Dashboard Stats Row */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
                  {[
                    { label: 'Memberships', value: stats.plansCount, icon: CreditCard, color: 'text-blue-500' },
                    { label: 'Trainers', value: stats.trainersCount, icon: Award, color: 'text-yellow-500' },
                    { label: 'Gallery Photos', value: stats.galleryCount, icon: Image, color: 'text-purple-500' },
                    { label: 'Client Reviews', value: stats.testimonialsCount, icon: Star, color: 'text-orange-500' },
                    { label: 'Contact Messages', value: stats.messagesCount, icon: MessageSquare, color: 'text-gymRed' },
                  ].map((s, idx) => {
                    const Icon = s.icon;
                    return (
                      <div key={idx} className="bg-gymGray-800 border border-gymGray-700/40 p-6 rounded-xl flex flex-col justify-between">
                        <div className="flex justify-between items-start mb-4">
                          <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{s.label}</span>
                          <Icon className={`${s.color} h-5 w-5`} />
                        </div>
                        <h4 className="text-3xl font-extrabold text-white font-display">{s.value}</h4>
                      </div>
                    );
                  })}
                </div>

                {/* Recent Messages Preview Box */}
                <div className="bg-gymGray-800 border border-gymGray-700/40 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider border-b border-gymGray-750 pb-3 flex items-center justify-between">
                    <span>Recent Messages ({messages.length})</span>
                    <button onClick={() => setActiveTab('messages')} className="text-gymRed hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors">
                      View Inbox
                    </button>
                  </h3>
                  
                  {messages.length === 0 ? (
                    <p className="text-gray-500 text-sm text-center py-6">Your inbox is clean. No messages received yet.</p>
                  ) : (
                    <div className="space-y-4">
                      {messages.slice(0, 3).map((msg) => (
                        <div key={msg.id} className="p-4 bg-gymGray-900/60 border border-gymGray-850 rounded-lg flex items-start justify-between">
                          <div>
                            <div className="flex flex-wrap gap-2 items-center mb-1">
                              <span className="text-white font-bold text-sm uppercase tracking-wide">{msg.name}</span>
                              <span className="text-[10px] text-gray-500 font-semibold">{msg.email || 'No Email'}</span>
                            </div>
                            <p className="text-gray-400 text-xs leading-relaxed font-sans">{msg.message}</p>
                          </div>
                          <button
                            onClick={() => handleMessageDelete(msg.id)}
                            className="text-gray-500 hover:text-gymRed p-1.5 rounded transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB: MEMBERSHIPS */}
            {activeTab === 'memberships' && (
              <div className="space-y-8 animate-fade-in">
                <div className="border-b border-gymGray-800 pb-4">
                  <h1 className="text-2xl font-bold text-white uppercase tracking-wider">Manage Membership Plans</h1>
                  <p className="text-gray-400 text-xs mt-0.5 font-sans">Configure packages, prices, durations, and features lists</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left Column: Form */}
                  <div className="lg:col-span-1 glass-card border border-gymGray-750 self-start">
                    <h3 className="text-md font-bold uppercase tracking-wider text-white border-b border-gymGray-750 pb-3 mb-6">
                      {planForm.id ? 'Edit Plan details' : 'Add New Plan'}
                    </h3>
                    <form onSubmit={handlePlanSubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Plan Name</label>
                        <input
                          type="text"
                          value={planForm.plan_name}
                          onChange={(e) => setPlanForm({ ...planForm, plan_name: e.target.value })}
                          placeholder="e.g., Monthly Pro"
                          className="w-full bg-gymGray-900 border border-gymGray-750 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gymRed"
                          required
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Price (INR)</label>
                          <input
                            type="number"
                            value={planForm.price}
                            onChange={(e) => setPlanForm({ ...planForm, price: e.target.value })}
                            placeholder="1200"
                            className="w-full bg-gymGray-900 border border-gymGray-750 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gymRed"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Duration</label>
                          <input
                            type="text"
                            value={planForm.duration}
                            onChange={(e) => setPlanForm({ ...planForm, duration: e.target.value })}
                            placeholder="e.g., 1 Month"
                            className="w-full bg-gymGray-900 border border-gymGray-750 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gymRed"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Description</label>
                        <textarea
                          value={planForm.description}
                          onChange={(e) => setPlanForm({ ...planForm, description: e.target.value })}
                          placeholder="Short description of the membership tier..."
                          className="w-full bg-gymGray-900 border border-gymGray-750 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gymRed h-20 resize-none"
                        ></textarea>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Features (Comma Separated)</label>
                        <textarea
                          value={planForm.features}
                          onChange={(e) => setPlanForm({ ...planForm, features: e.target.value })}
                          placeholder="Access to Cardio, Free Diet Chart, Steam Bath"
                          className="w-full bg-gymGray-900 border border-gymGray-750 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gymRed h-24 resize-none"
                        ></textarea>
                      </div>

                      <div className="flex gap-2 pt-2">
                        {planForm.id && (
                          <button
                            type="button"
                            onClick={() => setPlanForm({ id: null, plan_name: '', price: '', duration: '', description: '', features: '' })}
                            className="flex-1 bg-gymGray-750 hover:bg-gymGray-700 text-white font-semibold py-2.5 rounded-lg text-xs uppercase tracking-wide transition-colors"
                          >
                            Cancel
                          </button>
                        )}
                        <button
                          type="submit"
                          disabled={opLoading}
                          className="flex-grow btn-primary py-2.5 text-xs"
                        >
                          {opLoading ? 'Saving...' : planForm.id ? 'Save Changes' : 'Create Plan'}
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Right Column: Listing */}
                  <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-md font-bold uppercase tracking-wider text-white border-b border-gymGray-850 pb-3">Active Pricing Tiers</h3>
                    {plans.length === 0 ? (
                      <p className="text-gray-500 text-sm">No plans configured yet. Create one on the left!</p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {plans.map((plan) => {
                          const featuresList = Array.isArray(plan.features) ? plan.features : typeof plan.features === 'string' ? JSON.parse(plan.features) : [];
                          return (
                            <div key={plan.id} className="bg-gymGray-800 border border-gymGray-700/50 p-6 rounded-xl flex flex-col justify-between">
                              <div>
                                <div className="flex justify-between items-start mb-2">
                                  <h4 className="text-lg font-bold text-white">{plan.plan_name}</h4>
                                  <span className="text-gymRed font-bold text-lg">₹{plan.price}</span>
                                </div>
                                <p className="text-gray-400 text-xs mb-4">{plan.duration}</p>
                                <p className="text-gray-300 text-xs leading-relaxed mb-4">{plan.description}</p>
                                <ul className="space-y-1.5 text-xs text-gray-400 mb-6">
                                  {featuresList.map((f, i) => (
                                    <li key={i}>• {f}</li>
                                  ))}
                                </ul>
                              </div>
                              <div className="flex gap-2 border-t border-gymGray-750 pt-4">
                                <button
                                  onClick={() => setPlanForm({
                                    id: plan.id,
                                    plan_name: plan.plan_name,
                                    price: plan.price.toString(),
                                    duration: plan.duration,
                                    description: plan.description || '',
                                    features: featuresList.join(', '),
                                  })}
                                  className="flex-1 bg-gymGray-750 hover:bg-gymGray-700 text-white font-semibold py-1.5 rounded text-xs transition-colors"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => handlePlanDelete(plan.id)}
                                  className="flex-1 bg-gymRed/10 hover:bg-gymRed text-gymRed hover:text-white font-semibold py-1.5 rounded text-xs transition-colors border border-gymRed/20"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB: TRAINERS */}
            {activeTab === 'trainers' && (
              <div className="space-y-8 animate-fade-in">
                <div className="border-b border-gymGray-800 pb-4">
                  <h1 className="text-2xl font-bold text-white uppercase tracking-wider">Manage Trainer Profiles</h1>
                  <p className="text-gray-400 text-xs mt-0.5 font-sans">Add, update, or remove fitness coaches & display photos</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left Column: Form */}
                  <div className="lg:col-span-1 glass-card border border-gymGray-750 self-start">
                    <h3 className="text-md font-bold uppercase tracking-wider text-white border-b border-gymGray-750 pb-3 mb-6">Add Trainer Profile</h3>
                    <form onSubmit={handleTrainerSubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Trainer Name *</label>
                        <input
                          type="text"
                          value={trainerForm.name}
                          onChange={(e) => setTrainerForm({ ...trainerForm, name: e.target.value })}
                          placeholder="e.g., Vikram Sen"
                          className="w-full bg-gymGray-900 border border-gymGray-750 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gymRed"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Specialization</label>
                          <input
                            type="text"
                            value={trainerForm.specialization}
                            onChange={(e) => setTrainerForm({ ...trainerForm, specialization: e.target.value })}
                            placeholder="Strength / HIIT"
                            className="w-full bg-gymGray-900 border border-gymGray-750 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gymRed"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Experience (Years)</label>
                          <input
                            type="text"
                            value={trainerForm.experience}
                            onChange={(e) => setTrainerForm({ ...trainerForm, experience: e.target.value })}
                            placeholder="e.g., 5 Years"
                            className="w-full bg-gymGray-900 border border-gymGray-750 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gymRed"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Bio / Description</label>
                        <textarea
                          value={trainerForm.bio}
                          onChange={(e) => setTrainerForm({ ...trainerForm, bio: e.target.value })}
                          placeholder="Brief coach background info..."
                          className="w-full bg-gymGray-900 border border-gymGray-750 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gymRed h-24 resize-none"
                        ></textarea>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Upload Photo *</label>
                        <input
                          id="trainerImage"
                          type="file"
                          accept="image/*"
                          onChange={(e) => setTrainerForm({ ...trainerForm, image: e.target.files[0] })}
                          className="w-full text-xs text-gray-400 border border-gymGray-750 rounded-lg bg-gymGray-900 file:bg-gymRed file:border-none file:text-white file:px-4 file:py-2.5 file:font-semibold hover:file:bg-gymRed-hover cursor-pointer"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={opLoading}
                        className="w-full btn-primary py-2.5 text-xs mt-2"
                      >
                        {opLoading ? 'Uploading...' : 'Save Trainer'}
                      </button>
                    </form>
                  </div>

                  {/* Right Column: Listing */}
                  <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-md font-bold uppercase tracking-wider text-white border-b border-gymGray-850 pb-3">Active Gym Trainers</h3>
                    {trainers.length === 0 ? (
                      <p className="text-gray-500 text-sm">No trainer profiles set up. Create one on the left!</p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {trainers.map((t) => (
                          <div key={t.id} className="bg-gymGray-800 border border-gymGray-700/50 rounded-xl overflow-hidden shadow-md flex flex-col">
                            <div className="h-44 overflow-hidden bg-gymGray-900 relative">
                              {t.image ? (
                                <img src={`http://localhost:5000${t.image}`} alt={t.name} className="w-full h-full object-cover" />
                              ) : (
                                <div className="h-full flex items-center justify-center bg-gymGray-850 text-gray-600">
                                  No image uploaded
                                </div>
                              )}
                              {t.experience && (
                                <span className="absolute top-3 left-3 bg-gymRed text-white text-[10px] font-bold px-2 py-0.5 rounded">
                                  {t.experience}
                                </span>
                              )}
                            </div>
                            <div className="p-4 flex-grow flex flex-col justify-between">
                              <div>
                                <h4 className="text-md font-bold text-white mb-0.5">{t.name}</h4>
                                <span className="text-gymRed text-[10px] font-bold uppercase tracking-wider block mb-2">
                                  {t.specialization || 'Fitness Expert'}
                                </span>
                                <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">{t.bio}</p>
                              </div>
                              <button
                                onClick={() => handleTrainerDelete(t.id)}
                                className="mt-4 w-full flex items-center justify-center gap-1.5 bg-gymRed/10 hover:bg-gymRed text-gymRed hover:text-white py-1.5 rounded font-semibold text-xs transition-colors border border-gymRed/20"
                              >
                                <Trash2 size={12} /> Remove
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB: GALLERY */}
            {activeTab === 'gallery' && (
              <div className="space-y-8 animate-fade-in">
                <div className="border-b border-gymGray-800 pb-4">
                  <h1 className="text-2xl font-bold text-white uppercase tracking-wider">Manage Gallery Images</h1>
                  <p className="text-gray-400 text-xs mt-0.5 font-sans">Upload photos of workout floors, equipment, or fitness sessions</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left Column: Form */}
                  <div className="lg:col-span-1 glass-card border border-gymGray-750 self-start">
                    <h3 className="text-md font-bold uppercase tracking-wider text-white border-b border-gymGray-750 pb-3 mb-6">Upload Image</h3>
                    <form onSubmit={handleGallerySubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Caption</label>
                        <input
                          type="text"
                          value={galleryForm.caption}
                          onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                          placeholder="e.g., Heavy weight dumbbells setup"
                          className="w-full bg-gymGray-900 border border-gymGray-750 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gymRed"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Choose File *</label>
                        <input
                          id="galleryImageInput"
                          type="file"
                          accept="image/*"
                          onChange={(e) => setGalleryForm({ ...galleryForm, image: e.target.files[0] })}
                          className="w-full text-xs text-gray-400 border border-gymGray-750 rounded-lg bg-gymGray-900 file:bg-gymRed file:border-none file:text-white file:px-4 file:py-2.5 file:font-semibold hover:file:bg-gymRed-hover cursor-pointer"
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={opLoading}
                        className="w-full btn-primary py-2.5 text-xs mt-2"
                      >
                        {opLoading ? 'Uploading...' : 'Upload Image'}
                      </button>
                    </form>
                  </div>

                  {/* Right Column: Listing */}
                  <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-md font-bold uppercase tracking-wider text-white border-b border-gymGray-850 pb-3">Active Gallery Images</h3>
                    {gallery.length === 0 ? (
                      <p className="text-gray-500 text-sm">No uploaded images. Default stock images are currently showing on the public Gallery page.</p>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {gallery.map((g) => (
                          <div key={g.id} className="group relative bg-gymGray-800 border border-gymGray-700/50 rounded-lg overflow-hidden aspect-square">
                            <img src={`http://localhost:5000${g.image}`} alt={g.caption} className="w-full h-full object-cover" />
                            
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-gymGray-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3">
                              <p className="text-white text-[10px] font-semibold leading-normal truncate">{g.caption || 'Gallery Image'}</p>
                              <button
                                onClick={() => handleGalleryDelete(g.id)}
                                className="bg-gymRed text-white p-2 rounded-full self-end hover:bg-gymRed-hover transition-colors"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB: TESTIMONIALS */}
            {activeTab === 'testimonials' && (
              <div className="space-y-8 animate-fade-in">
                <div className="border-b border-gymGray-800 pb-4">
                  <h1 className="text-2xl font-bold text-white uppercase tracking-wider">Manage Client Reviews</h1>
                  <p className="text-gray-400 text-xs mt-0.5 font-sans">Add google reviews, client comments, and configure ratings (1-5 stars)</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left Column: Form */}
                  <div className="lg:col-span-1 glass-card border border-gymGray-750 self-start">
                    <h3 className="text-md font-bold uppercase tracking-wider text-white border-b border-gymGray-750 pb-3 mb-6">Add Testimonial</h3>
                    <form onSubmit={handleTestimonialSubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Client Name *</label>
                        <input
                          type="text"
                          value={testimonialForm.name}
                          onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
                          placeholder="e.g., Rohan Sharma"
                          className="w-full bg-gymGray-900 border border-gymGray-750 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gymRed"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Rating (1 to 5 Stars)</label>
                        <select
                          value={testimonialForm.rating}
                          onChange={(e) => setTestimonialForm({ ...testimonialForm, rating: parseInt(e.target.value) })}
                          className="w-full bg-gymGray-900 border border-gymGray-750 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gymRed cursor-pointer"
                        >
                          <option value="5">5 Stars</option>
                          <option value="4">4 Stars</option>
                          <option value="3">3 Stars</option>
                          <option value="2">2 Stars</option>
                          <option value="1">1 Star</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Review message *</label>
                        <textarea
                          value={testimonialForm.review}
                          onChange={(e) => setTestimonialForm({ ...testimonialForm, review: e.target.value })}
                          placeholder="Paste the user review..."
                          className="w-full bg-gymGray-900 border border-gymGray-750 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gymRed h-28 resize-none"
                          required
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        disabled={opLoading}
                        className="w-full btn-primary py-2.5 text-xs mt-2"
                      >
                        {opLoading ? 'Saving...' : 'Add Review'}
                      </button>
                    </form>
                  </div>

                  {/* Right Column: Listing */}
                  <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-md font-bold uppercase tracking-wider text-white border-b border-gymGray-850 pb-3">Active Client Testimonials</h3>
                    {testimonials.length === 0 ? (
                      <p className="text-gray-500 text-sm">No testimonials set up. Create one on the left!</p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {testimonials.map((test) => (
                          <div key={test.id} className="bg-gymGray-800 border border-gymGray-700/50 p-5 rounded-xl flex flex-col justify-between">
                            <div>
                              <div className="flex gap-0.5 mb-2">
                                {Array.from({ length: 5 }, (_, idx) => (
                                  <Star
                                    key={idx}
                                    size={12}
                                    className={idx < test.rating ? 'fill-gymRed text-gymRed' : 'text-gymGray-600'}
                                  />
                                ))}
                              </div>
                              <p className="text-gray-300 text-xs italic mb-4 leading-relaxed">"{test.review}"</p>
                            </div>
                            <div className="flex justify-between items-center border-t border-gymGray-750 pt-3">
                              <span className="text-white font-bold text-xs uppercase tracking-wide">{test.name}</span>
                              <button
                                onClick={() => handleTestimonialDelete(test.id)}
                                className="text-gymRed hover:text-white bg-gymRed/10 hover:bg-gymRed p-1 rounded transition-colors"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB: MESSAGES */}
            {activeTab === 'messages' && (
              <div className="space-y-8 animate-fade-in">
                <div className="border-b border-gymGray-800 pb-4">
                  <h1 className="text-2xl font-bold text-white uppercase tracking-wider">Contact Form Submissions</h1>
                  <p className="text-gray-400 text-xs mt-0.5 font-sans">Inbox containing inquiries sent by potential clients</p>
                </div>

                {messages.length === 0 ? (
                  <div className="glass-card text-center py-12 text-gray-500">
                    <Mail size={32} className="mx-auto text-gymGray-600 mb-4" />
                    <p className="text-sm">Inbox is completely clean! No messages received yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {messages.map((msg) => (
                      <div key={msg.id} className="bg-gymGray-800 border border-gymGray-700/50 rounded-xl p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-4 border-b border-gymGray-750 pb-3">
                            <div>
                              <h4 className="text-white font-bold text-sm uppercase tracking-wider">{msg.name}</h4>
                              <p className="text-[10px] text-gray-500 font-sans mt-0.5">Submitted: {new Date(msg.created_at).toLocaleDateString()}</p>
                            </div>
                            <button
                              onClick={() => handleMessageDelete(msg.id)}
                              className="text-gray-500 hover:text-gymRed p-1 rounded transition-colors"
                              title="Delete Submission"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>

                          <p className="text-gray-300 text-sm leading-relaxed font-sans mb-6">
                            {msg.message}
                          </p>
                        </div>

                        <div className="border-t border-gymGray-750 pt-4 flex flex-col gap-2 text-xs text-gray-400 font-sans">
                          {msg.email && (
                            <span className="flex items-center gap-2">
                              <Mail size={12} className="text-gymRed" /> {msg.email}
                            </span>
                          )}
                          {msg.phone && (
                            <span className="flex items-center gap-2">
                              <Phone size={12} className="text-gymRed" /> {msg.phone}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        )}

      </main>

    </div>
  );
};

export default Dashboard;
// 
