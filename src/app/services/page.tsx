"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function ServicesPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSuccess("Thank you for your message. We'll get back to you soon!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {/* ── HeroFullScreen ── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80" alt="Light Ahead Movement Services" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-gray-900/40" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-3xl">
            <p className="text-amber-300 font-semibold text-sm tracking-widest uppercase mb-4">Illuminating paths to progress and possibility</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6">
              Our Services
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl">
              Empowering communities and individuals to navigate challenges with clarity, purpose, and sustainable solutions that create lasting positive change.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-3.5 rounded-xl font-semibold text-lg shadow-lg shadow-blue-600/25 hover:bg-blue-500 hover:shadow-xl transition-all duration-300">
                Start Your Journey
              </Link>
              <Link href="/about" className="inline-flex items-center justify-center border-2 border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FeatureGrid ── */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">What We Offer</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Comprehensive Solutions for Lasting Change</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">We provide evidence-based approaches and collaborative partnerships that illuminate pathways to genuine progress.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group border-none">
              <CardHeader className="p-0 mb-6">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                  <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                  </svg>
                </div>
                <CardTitle className="text-xl font-semibold text-gray-900 mb-3">Community Empowerment Solutions</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-gray-500 leading-relaxed">We partner with communities to build sustainable capacity, foster local leadership, and create collaborative solutions that address unique challenges while unlocking long-term potential for growth and resilience.</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group border-none">
              <CardHeader className="p-0 mb-6">
                <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-200 transition-colors duration-300">
                  <svg className="w-7 h-7 text-amber-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <CardTitle className="text-xl font-semibold text-gray-900 mb-3">Strategic Guidance</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-gray-500 leading-relaxed">Our evidence-based approaches provide clear direction through complex challenges, helping organizations and communities make informed decisions that lead to sustainable outcomes.</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group border-none">
              <CardHeader className="p-0 mb-6">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-200 transition-colors duration-300">
                  <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                  </svg>
                </div>
                <CardTitle className="text-xl font-semibold text-gray-900 mb-3">Capacity Building</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-gray-500 leading-relaxed">We strengthen organizational capabilities through training, mentorship, and resource development, ensuring communities have the tools they need for long-term success and impact.</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group border-none">
              <CardHeader className="p-0 mb-6">
                <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-200 transition-colors duration-300">
                  <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
                  </svg>
                </div>
                <CardTitle className="text-xl font-semibold text-gray-900 mb-3">Collaborative Partnerships</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-gray-500 leading-relaxed">We facilitate meaningful connections between stakeholders, fostering collaborative approaches that leverage diverse strengths and perspectives for maximum collective impact.</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group border-none">
              <CardHeader className="p-0 mb-6">
                <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-200 transition-colors duration-300">
                  <svg className="w-7 h-7 text-red-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
                  </svg>
                </div>
                <CardTitle className="text-xl font-semibold text-gray-900 mb-3">Impact Assessment</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-gray-500 leading-relaxed">We measure and evaluate progress through comprehensive assessment frameworks, ensuring accountability and providing data-driven insights for continuous improvement.</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group border-none">
              <CardHeader className="p-0 mb-6">
                <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-200 transition-colors duration-300">
                  <svg className="w-7 h-7 text-indigo-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                  </svg>
                </div>
                <CardTitle className="text-xl font-semibold text-gray-900 mb-3">Sustainable Solutions</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-gray-500 leading-relaxed">We design and implement solutions that prioritize environmental stewardship, social equity, and economic viability, ensuring lasting positive impact for future generations.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ── SplitContent ── */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Our Approach</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Evidence-Based Solutions for Real Impact</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">Light Ahead Movement is dedicated to empowering communities and individuals to overcome challenges through innovative, sustainable solutions. We believe that with the right guidance and resources, every person and community has the potential to create meaningful, lasting change.</p>
              <p className="text-gray-500 leading-relaxed">Our mission centers on providing clarity and direction to those navigating complex social, environmental, and economic obstacles. Through collaborative partnerships and evidence-based approaches, we illuminate pathways that lead to genuine progress and expanded possibilities for all.</p>
            </div>
            <div className="relative overflow-hidden rounded-2xl">
              <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80" alt="Community collaboration and empowerment" className="w-full h-80 lg:h-96 object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ── TestimonialSection ── */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-8">Client Success</p>
          <div className="flex justify-center gap-1 mb-8">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <blockquote className="text-2xl sm:text-3xl font-medium text-gray-900 leading-relaxed mb-8">
            "Working with Light Ahead Movement transformed our community's approach to sustainable development. Their evidence-based guidance helped us navigate complex challenges and create solutions that truly work for everyone."
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
              MR
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-900">Dr. Maria Rodriguez</p>
              <p className="text-gray-500 text-sm">Community Development Director</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── ContactForm ── */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Get Started</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Ready to Make a Difference?</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">Contact us to learn more about our services and how we can help illuminate your path to progress.</p>
          </div>
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-8 sm:p-10 space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name <span className="text-red-500">*</span></label>
                <Input
                  type="text" 
                  required 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email <span className="text-red-500">*</span></label>
                <Input
                  type="email" 
                  required 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message <span className="text-red-500">*</span></label>
              <textarea
                required 
                rows={5} 
                value={message} 
                onChange={(e) => setMessage(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all resize-none"
                placeholder="Tell us about your project or how we can help"
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            {success && <p className="text-green-600 text-sm">{success}</p>}
            <Button
              type="submit" 
              disabled={saving}
              className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg shadow-blue-600/25 hover:bg-blue-500 hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? "Sending..." : "Send Message"}
            </Button>
            <p className="text-xs text-gray-400 text-center"><span className="text-red-500">*</span> Required fields</p>
          </form>
        </div>
      </section>

      {/* ── CTABanner ── */}
      <section className="py-24 sm:py-32 bg-gradient-to-r from-blue-600 to-blue-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.1),transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Ready to Illuminate Your Path?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">Join us in creating sustainable solutions that make a lasting difference in communities around the world.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center bg-white text-blue-700 px-10 py-4 rounded-xl font-semibold text-lg shadow-lg hover:bg-blue-50 hover:shadow-xl transition-all duration-300">
              Start Your Journey
            </Link>
            <Link href="/about" className="inline-flex items-center justify-center border-2 border-white/30 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
              Learn About Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}