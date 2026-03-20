"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <>
      {/* ── HeroFullScreen ── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80" alt="Light Ahead Movement" className="w-full h-full object-cover" />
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
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-500 px-8 py-3.5 text-lg shadow-lg shadow-blue-600/25">
                <Link href="/contact">Start Your Journey</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 px-8 py-3.5 text-lg">
                <Link href="/services">Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── About Mission Statement ── */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Our Mission</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Dedicated to Empowerment</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Light Ahead Movement is dedicated to empowering communities and individuals to overcome challenges through innovative, sustainable solutions. We believe that with the right guidance and resources, every person and community has the potential to create meaningful, lasting change.
              </p>
              <p className="text-gray-500 leading-relaxed">
                Our mission centers on providing clarity and direction to those navigating complex social, environmental, and economic obstacles. Through collaborative partnerships and evidence-based approaches, we illuminate pathways that lead to genuine progress and expanded possibilities for all.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-2xl">
              <img src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=800&q=80" alt="Community empowerment mission" className="w-full h-80 lg:h-96 object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Approach ── */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Our Approach</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">How We Make a Difference</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">We focus on sustainable solutions that create lasting positive change through collaboration and evidence-based methods.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                  <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Collaborative Partnerships</h3>
                <p className="text-gray-500 leading-relaxed">We work closely with communities to understand their unique challenges and develop tailored solutions together.</p>
              </CardContent>
            </Card>

            <Card className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                  <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Evidence-Based Solutions</h3>
                <p className="text-gray-500 leading-relaxed">Our methods are grounded in research and proven strategies that deliver measurable, sustainable results.</p>
              </CardContent>
            </Card>

            <Card className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                  <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3.75 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Innovative Guidance</h3>
                <p className="text-gray-500 leading-relaxed">We illuminate new pathways and possibilities through creative thinking and forward-looking strategies.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ── Our Services ── */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative overflow-hidden rounded-2xl lg:order-1">
              <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80" alt="Community empowerment solutions" className="w-full h-80 lg:h-96 object-cover" />
            </div>
            <div className="lg:order-2">
              <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">What We Offer</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Community Empowerment Solutions</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                We partner with communities to build sustainable capacity, foster local leadership, and create collaborative solutions that address unique challenges while unlocking long-term potential for growth and resilience.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                Our comprehensive approach ensures that communities are equipped with the tools, knowledge, and support systems needed to thrive independently and create lasting positive change.
              </p>
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-500">
                <Link href="/services">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonial ── */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-8">What People Say</p>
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
            <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold text-lg">
              MR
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
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Ready to Create Lasting Change?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            Let us help illuminate your path to progress. Together, we can overcome challenges and unlock new possibilities for your community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-blue-700 hover:bg-blue-50 px-10 py-4 text-lg shadow-lg">
              <Link href="/contact">Start Your Journey</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 px-10 py-4 text-lg">
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}