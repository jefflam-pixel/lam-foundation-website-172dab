"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  const [donationAmount, setDonationAmount] = useState("Monthly");
  const [donationValue, setDonationValue] = useState("25");
  const [email, setEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState("");

  const handleDonate = () => {
    // Handle donation logic
    console.log(`Donating ${donationValue} ${donationAmount}`);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterSuccess("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <>
      {/* ── Hero Section ── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80" alt="Light Ahead Movement" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-gray-900/40" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-3xl">
            <p className="text-amber-300 font-semibold text-sm tracking-widest uppercase mb-4">Illuminating paths to progress and possibility</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6">
              Illuminating Paths to Progress and Possibility
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl">
              Empowering communities and individuals to navigate challenges with clarity, purpose, and sustainable solutions that create lasting positive change.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 rounded-xl font-semibold text-lg shadow-lg shadow-blue-600/25 transition-all duration-300">
                Start Your Journey
              </Button>
              <Button variant="outline" size="lg" className="border-2 border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Donation Section ── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Make a Difference Today</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Your support helps us illuminate pathways to progress for communities and individuals who need it most. Every contribution creates lasting positive change.
              </p>
              <div className="flex gap-4 mb-6">
                <Button 
                  variant={donationAmount === "Monthly" ? "default" : "outline"}
                  onClick={() => setDonationAmount("Monthly")}
                  className={donationAmount === "Monthly" ? "bg-blue-600 text-white" : ""}
                >
                  Monthly
                </Button>
                <Button 
                  variant={donationAmount === "One off" ? "default" : "outline"}
                  onClick={() => setDonationAmount("One off")}
                  className={donationAmount === "One off" ? "bg-blue-600 text-white" : ""}
                >
                  One off
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {["25", "50", "100"].map((amount) => (
                  <Button
                    key={amount}
                    variant={donationValue === amount ? "default" : "outline"}
                    onClick={() => setDonationValue(amount)}
                    className={`py-3 text-lg font-semibold ${
                      donationValue === amount ? "bg-blue-600 text-white" : ""
                    }`}
                  >
                    £{amount}
                  </Button>
                ))}
              </div>
              <Button onClick={handleDonate} size="lg" className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold text-lg py-4 rounded-xl transition-all duration-300">
                Donate now
              </Button>
            </div>
            <div className="relative overflow-hidden rounded-2xl">
              <img src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&q=80" alt="Community empowerment" className="w-full h-80 lg:h-96 object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ── This Week in Focus ── */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">This week in focus</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Discover the impact we're making in communities and the stories of transformation we're proud to share.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white hover:shadow-lg transition-shadow duration-300 group overflow-hidden">
              <div className="relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80" alt="Community Development" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                <Badge className="absolute top-4 left-4 bg-blue-600 text-white">Featured Story</Badge>
              </div>
              <CardContent className="p-6">
                <CardTitle className="text-xl font-semibold text-gray-900 mb-3">Community Empowerment Solutions</CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed mb-4">
                  We partner with communities to build sustainable capacity, foster local leadership, and create collaborative solutions that address unique challenges while unlocking long-term potential for growth and resilience.
                </CardDescription>
                <Link href="/programs" className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                  Read their stories →
                </Link>
              </CardContent>
            </Card>
            
            <Card className="bg-white hover:shadow-lg transition-shadow duration-300 group overflow-hidden">
              <div className="relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=800&q=80" alt="Mission Impact" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <CardContent className="p-6">
                <CardTitle className="text-xl font-semibold text-gray-900 mb-3">Our Mission: Then and Now</CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed mb-4">
                  There is no one-size-fits-all approach. To help communities progress, we start with understanding their unique challenges, building trust, and creating solutions together.
                </CardDescription>
                <Link href="/about" className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                  Louise's story →
                </Link>
              </CardContent>
            </Card>
            
            <Card className="bg-white hover:shadow-lg transition-shadow duration-300 group overflow-hidden">
              <div className="relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80" alt="Community Support" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <CardContent className="p-6">
                <CardTitle className="text-xl font-semibold text-gray-900 mb-3">Reflecting on Community Growth</CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed mb-4">
                  We know communities simply need guidance and resources from those willing to listen and meet them where they are. Right where possibility begins.
                </CardDescription>
                <Link href="/impact" className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                  Read Zack's story →
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ── About Section ── */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">About Light Ahead Movement</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Empowering Change Through Collaboration</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Light Ahead Movement is dedicated to empowering communities and individuals to overcome challenges through innovative, sustainable solutions. We believe that with the right guidance and resources, every person and community has the potential to create meaningful, lasting change.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                Our mission centers on providing clarity and direction to those navigating complex social, environmental, and economic obstacles. Through collaborative partnerships and evidence-based approaches, we illuminate pathways that lead to genuine progress and expanded possibilities for all.
              </p>
              <Link href="/about">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 rounded-xl font-semibold transition-all duration-300">
                  Learn About Our Mission
                </Button>
              </Link>
            </div>
            <div className="relative overflow-hidden rounded-2xl">
              <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80" alt="About Light Ahead Movement" className="w-full h-80 lg:h-96 object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonial Section ── */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-8">Community Voices</p>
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
            <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
              DR
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-900">Dr. Maria Rodriguez</p>
              <p className="text-gray-500 text-sm">Community Development Director</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-24 sm:py-32 bg-gradient-to-r from-blue-600 to-blue-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.1),transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Ready to Illuminate Your Path?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            Join us in creating sustainable solutions that empower communities and individuals to overcome challenges and unlock their full potential for meaningful change.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-blue-700 px-10 py-4 rounded-xl font-semibold text-lg shadow-lg hover:bg-blue-50 hover:shadow-xl transition-all duration-300">
                Start Your Journey
              </Button>
            </Link>
            <Link href="/programs">
              <Button variant="outline" size="lg" className="border-2 border-white/30 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
                Explore Programs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Newsletter Signup ── */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Stay Connected with Our Movement</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">Get updates on our latest community initiatives, success stories, and opportunities to make a difference.</p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20"
            />
            <Button type="submit" className="px-8 py-3.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-500 transition-all duration-300 whitespace-nowrap">
              Subscribe
            </Button>
          </form>
          {newsletterSuccess && <p className="text-green-400 text-sm mt-4">{newsletterSuccess}</p>}
          <p className="text-gray-500 text-xs mt-4">No spam. Unsubscribe anytime.</p>
        </div>
      </section>
    </>
  );
}