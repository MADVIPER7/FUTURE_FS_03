import React, { useState, useEffect } from 'react';
import MembershipCard from '../components/MembershipCard';
import api from '../services/api';

const Membership = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/memberships')
      .then((res) => setPlans(res.data))
      .catch((err) => console.error("Error loading plans:", err))
      .finally(() => setLoading(false));
  }, []);

  const faqs = [
    {
      q: 'Do you offer a free trial?',
      a: 'Yes, we offer a 1-day free guest pass for new clients residing in Kovaipudur. You can consult any of our trainers during your visit.'
    },
    {
      q: 'Can I freeze my membership plan?',
      a: 'Memberships on Quarterly and Yearly plans can be temporarily frozen for up to 7 days and 30 days respectively in case of medical emergencies or travel. A prior notice is required.'
    },
    {
      q: 'Is personal training included in plans?',
      a: 'General gym guidance is included in all memberships. One-on-one personal training requires a separate add-on plan. Consult our trainers for custom rates.'
    },
    {
      q: 'Are locker facilities free to use?',
      a: 'Daily lockers are free to use during your workout. Monthly/yearly dedicated locker renewals are available at separate rates.'
    }
  ];

  return (
    <div className="pt-20">
      
      {/* Banner / Header */}
      <section className="relative py-24 bg-gymGray-900 overflow-hidden border-b border-gymGray-800">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop"
            alt="Membership Banner"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-gymRed text-xs font-bold uppercase tracking-widest block mb-2">Pricing</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">Choose Your Plan</h1>
          <div className="h-1 w-12 bg-gymRed mx-auto mt-4"></div>
        </div>
      </section>

      {/* Pricing Cards Grid */}
      <section className="py-24 bg-gymGray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {loading ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gymRed mx-auto"></div>
            </div>
          ) : plans.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
              {plans.map((plan) => (
                <MembershipCard key={plan.id} plan={plan} />
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center py-10">No pricing plans have been configured. Contact the administrator.</p>
          )}

          {/* Refund Notice */}
          <div className="mt-16 text-center max-w-2xl mx-auto bg-gymGray-800/40 p-6 rounded-xl border border-gymGray-750">
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-2">Important Note</p>
            <p className="text-sm text-gray-400 font-sans">
              All membership fees are non-refundable. Please make sure to read through the Gym Rules and Regulations handbook before making payments.
            </p>
          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gymGray-800/20 border-t border-gymGray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gymRed text-xs font-bold uppercase tracking-widest block mb-2">FAQ</span>
            <h2 className="text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
            <div className="h-1 w-12 bg-gymRed mx-auto mt-4"></div>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="glass-card">
                <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">{faq.q}</h3>
                <p className="text-gray-400 text-sm leading-relaxed font-sans">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Membership;
// 
