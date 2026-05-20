import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <main className="bg-bg pt-24 min-h-screen">
      <div className="section-container py-12 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="label-text text-cyan block mb-3">Get in Touch</span>
          <h1 className="font-body text-4xl md:text-5xl font-extrabold text-white">Contact</h1>
          <p className="font-body text-sm text-gray-text mt-2">
            Questions about our data, partnership inquiries, or custom research requests.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8">
          {/* Info */}
          <div className="space-y-4">
            {[
              { icon: MapPin, title: 'Location', desc: 'San Francisco, CA\nUnited States' },
              { icon: Mail, title: 'Email', desc: 'data@gamemetrics.io' },
            ].map(item => (
              <div key={item.title} className="flex gap-3 p-4 bg-surface rounded-xl border border-white/5">
                <item.icon size={20} className="text-cyan flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <h3 className="font-body text-sm font-semibold text-white">{item.title}</h3>
                  <p className="font-body text-xs text-gray-text mt-0.5 whitespace-pre-line leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}

            <div className="p-4 bg-cyan/5 rounded-xl border border-cyan/20">
              <h3 className="font-body text-sm font-semibold text-cyan mb-1">Data Requests</h3>
              <p className="font-body text-xs text-gray-text leading-relaxed">
                Looking for custom gaming industry reports or API access? Reach out — we work with publishers, investors, and research firms.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-surface rounded-xl border border-white/5 p-5">
            {sent ? (
              <div className="text-center py-14">
                <CheckCircle size={40} className="text-green mx-auto mb-3" />
                <h3 className="font-body text-xl font-bold text-white">Message Sent</h3>
                <p className="font-body text-xs text-gray-text mt-1">We will respond within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="label-text text-gray-muted block mb-1.5">Name</label>
                    <input required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-3.5 py-2.5 bg-surface-light border border-white/10 rounded-lg text-white font-body text-sm placeholder:text-gray-muted focus:border-cyan/50 focus:outline-none transition-colors" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="label-text text-gray-muted block mb-1.5">Email</label>
                    <input required type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="w-full px-3.5 py-2.5 bg-surface-light border border-white/10 rounded-lg text-white font-body text-sm placeholder:text-gray-muted focus:border-cyan/50 focus:outline-none transition-colors" placeholder="you@company.com" />
                  </div>
                </div>
                <div>
                  <label className="label-text text-gray-muted block mb-1.5">Subject</label>
                  <input required value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })} className="w-full px-3.5 py-2.5 bg-surface-light border border-white/10 rounded-lg text-white font-body text-sm placeholder:text-gray-muted focus:border-cyan/50 focus:outline-none transition-colors" placeholder="Data request, partnership, etc." />
                </div>
                <div>
                  <label className="label-text text-gray-muted block mb-1.5">Message</label>
                  <textarea required rows={4} value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} className="w-full px-3.5 py-2.5 bg-surface-light border border-white/10 rounded-lg text-white font-body text-sm placeholder:text-gray-muted focus:border-cyan/50 focus:outline-none transition-colors resize-none" placeholder="Tell us what you need..." />
                </div>
                <button type="submit" className="w-full py-3 bg-cyan text-bg font-body text-sm font-bold rounded-lg hover:bg-cyan-dark transition-colors flex items-center justify-center gap-2">
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
