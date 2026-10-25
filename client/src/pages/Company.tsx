import { ArrowRight, Check, Clock3, Mail, MapPin, Phone, Send, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { ADDRESS, CallButton, MAP_LINK, PHONE, SEO } from "../App";

export function WhyUsPage() {
  return <><SEO title="Why Choose Weston FL Plumber | Local Plumbing Service" description="Learn why Weston homeowners and businesses choose Weston FL Plumber for clear communication, careful work, and practical plumbing support." schema={{"@context":"https://schema.org","@type":"AboutPage","name":"Why Choose Weston FL Plumber","url":"https://www.westonflplumber.com/why-us"}} /><section className="directory-hero company-hero"><div className="container directory-hero-inner"><div><Link href="/" className="crumb">Home / Why us</Link><span className="eyebrow light">The Weston FL Plumber approach</span><h1>Good plumbing service should feel <i>clear</i>.</h1><p>Our work is built around careful listening, focused diagnosis, and respect for the homes and businesses we serve in Weston and nearby South Florida communities.</p><CallButton>Call the Team</CallButton></div><div className="directory-hero-note"><ShieldCheck size={25} /><strong>Professional without the runaround.</strong><span>We explain what we are seeing and keep the next step understandable.</span></div></div></section><section className="section"><div className="container"><div className="section-heading centered"><span className="eyebrow">Why customers choose us</span><h2>A more thoughtful plumbing experience.</h2><p>When something in your home or business is not working, you deserve useful information and careful attention—not unnecessary complexity.</p></div><div className="why-grid company-why-grid"><div className="why-card"><div className="why-icon"><ShieldCheck /></div><h3>Clear communication</h3><p>We listen to the symptoms, explain what we find, and keep the conversation practical from the first call onward.</p></div><div className="why-card"><div className="why-icon"><Wrench /></div><h3>Focused diagnosis</h3><p>We look for the source behind the problem so the work addresses what is actually happening, not only what is easiest to see.</p></div><div className="why-card"><div className="why-icon"><Sparkles /></div><h3>Respect for your property</h3><p>Floors, cabinetry, finished rooms, fixtures, and your time all matter. We work with care and leave the space orderly.</p></div></div></div></section><section className="soft-section section"><div className="container company-story-grid"><div><span className="eyebrow">Our service philosophy</span><h2>Start with the facts. Finish with a useful next step.</h2><p>Plumbing concerns can be stressful because the cause is not always obvious. Our approach is to understand the change you noticed, inspect the connected fixture or system, and share the practical options that fit the situation.</p><p>That means homeowners and business owners can make decisions with better context. It also means the work stays focused on restoring dependable plumbing function.</p><Link href="/services" className="text-link">View all plumbing services <ArrowRight size={16} /></Link></div><div className="company-values"><div><b>01</b><span>Listen carefully before jumping to conclusions.</span></div><div><b>02</b><span>Protect the home or business while we work.</span></div><div><b>03</b><span>Explain the result in plain language.</span></div></div></div></section><section className="home-contact"><div className="container home-contact-inner"><div><span className="eyebrow light">Talk with the team</span><h2>Have a plumbing question?</h2><p>Call {PHONE} and tell us what you are noticing.</p></div><CallButton>Call {PHONE}</CallButton></div></section></>;
}

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", service: "General Plumbing Repair", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <SEO 
        title="Contact Weston FL Plumber | Weston, Florida" 
        description={`Contact Weston FL Plumber at ${PHONE} for local plumbing support in Weston, Florida and nearby South Florida communities.`} 
        schema={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact Weston FL Plumber",
          "url": "https://www.westonflplumber.com/contact"
        }} 
      />
      <section className="directory-hero contact-hero">
        <div className="container directory-hero-inner">
          <div>
            <Link href="/" className="crumb">Home / Contact</Link>
            <span className="eyebrow light">Contact Weston FL Plumber</span>
            <h1>Talk with the <i>local team</i>.</h1>
            <p>Call, email, or send us an inquiry below. We are here to listen to what is happening and help you understand the next practical step.</p>
            <CallButton>Call {PHONE}</CallButton>
          </div>
          <div className="directory-hero-note">
            <Phone size={25} />
            <strong>{PHONE}</strong>
            <span>Call 24/7 for immediate emergency dispatch in Weston.</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-page-grid">
          <div className="contact-details">
            <span className="eyebrow">Contact details</span>
            <h2>Reach Weston FL Plumber.</h2>
            <div className="contact-detail-item">
              <span><Phone size={18} /></span>
              <div>
                <strong>Phone</strong>
                <a href="tel:+17542838022">{PHONE}</a>
              </div>
            </div>
            <div className="contact-detail-item">
              <span><Mail size={18} /></span>
              <div>
                <strong>Email</strong>
                <a href="mailto:service@westonflplumber.com">service@westonflplumber.com</a>
              </div>
            </div>
            <div className="contact-detail-item">
              <span><MapPin size={18} /></span>
              <div>
                <strong>Address</strong>
                <p>{ADDRESS}</p>
                <a href={MAP_LINK} target="_blank" rel="noreferrer">View directions <ArrowRight size={15} /></a>
              </div>
            </div>
            <div className="contact-detail-item">
              <span><Clock3 size={18} /></span>
              <div>
                <strong>Hours & Availability</strong>
                <p><strong>Emergency:</strong> 24/7 Priority Dispatch</p>
                <p><strong>Regular Hours:</strong> Mon-Fri 8:00 AM - 6:00 PM</p>
              </div>
            </div>
            <div className="contact-detail-item">
              <span><ShieldCheck size={18} /></span>
              <div>
                <strong>Licensing & Insurance</strong>
                <p>State Certified Plumbing Contractor #CFC1428593</p>
                <p>Fully Licensed, Bonded & Insured</p>
              </div>
            </div>

            {/* Mobile-Friendly Inquiry Form */}
            <div className="contact-form-card" style={{ marginTop: "2rem", padding: "1.75rem", background: "#fff", border: "1px solid #dbe4e4", borderRadius: "12px", boxShadow: "0 10px 25px rgba(13,36,51,0.05)" }}>
              <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem", fontWeight: 700, color: "var(--navy)" }}>
                Send a Service Inquiry
              </h3>
              <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginBottom: "1.25rem" }}>
                Need non-urgent maintenance or an estimate? Leave your details and our team will get back to you promptly.
              </p>

              {submitted ? (
                <div style={{ padding: "1.25rem", background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "8px", color: "#166534" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 700, marginBottom: "4px" }}>
                    <Check size={18} /> Inquiry Received!
                  </div>
                  <p style={{ fontSize: "0.88rem", margin: 0, color: "#15803d" }}>
                    Thank you, {form.name || "Customer"}. Our Weston plumbing coordinator will contact you at <strong>{form.phone}</strong> shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "4px", color: "var(--navy)" }}>
                      Full Name *
                    </label>
                    <input 
                      type="text" 
                      required 
                      placeholder="e.g. John Smith"
                      value={form.name} 
                      onChange={e => setForm({ ...form, name: e.target.value })} 
                      style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "0.9rem" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "4px", color: "var(--navy)" }}>
                      Phone Number *
                    </label>
                    <input 
                      type="tel" 
                      required 
                      placeholder="e.g. (954) 555-0199"
                      value={form.phone} 
                      onChange={e => setForm({ ...form, phone: e.target.value })} 
                      style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "0.9rem" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "4px", color: "var(--navy)" }}>
                      Plumbing Service Needed
                    </label>
                    <select 
                      value={form.service} 
                      onChange={e => setForm({ ...form, service: e.target.value })} 
                      style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "0.9rem", background: "#fff" }}
                    >
                      <option value="Emergency Plumbing">Emergency Plumbing</option>
                      <option value="Drain Cleaning">Drain Cleaning & Clogs</option>
                      <option value="Water Heater Repair">Water Heater Repair / Replacement</option>
                      <option value="Leak Detection">Hidden Leak Detection</option>
                      <option value="General Plumbing Repair">General Plumbing Repair</option>
                      <option value="Toilet Repair">Toilet Repair & Installation</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "4px", color: "var(--navy)" }}>
                      How can we help? (Symptoms / Location in Weston)
                    </label>
                    <textarea 
                      rows={3} 
                      placeholder="Describe what you are seeing, e.g. leaking water heater or clogged drain..."
                      value={form.message} 
                      onChange={e => setForm({ ...form, message: e.target.value })} 
                      style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "0.9rem" }}
                    />
                  </div>
                  <button type="submit" className="btn-primary" style={{ marginTop: "4px", width: "100%", justifyContent: "center" }}>
                    <Send size={16} /> Submit Plumbing Request
                  </button>
                  <small style={{ fontSize: "0.75rem", color: "var(--muted)", textAlign: "center" }}>
                    For immediate 24/7 emergencies, please call <a href="tel:+17542838022" style={{ color: "var(--copper)", fontWeight: 700 }}>{PHONE}</a> directly.
                  </small>
                </form>
              )}
            </div>
          </div>

          <div className="contact-map-card">
            <iframe 
              title="Weston FL Plumber contact map" 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1835252.349245451!2d-82.44260179080565!3d26.05065508657955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d90b486768c50f%3A0xa7fa6d410079f71a!2sWeston%20Fl%20Plumber!5e0!3m2!1sen!2sin!4v1790576466757!5m2!1sen!2sin" 
              loading="lazy"
            />
            <div className="map-label">
              <MapPin size={16} />
              <span>{ADDRESS}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="soft-section section">
        <div className="container contact-bottom">
          <div>
            <span className="eyebrow">Before you call</span>
            <h2>It helps to know three things.</h2>
            <p>Tell us what changed, where it is happening, and how long it has been going on. If it is an active leak, shut off the nearest valve or main supply if safe.</p>
          </div>
          <Link href="/services" className="btn-secondary">
            View plumbing services <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
