"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function GalleryPage() {
  return (
    <>
      {/* ── HeroFullScreen ── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80" alt="Light Ahead Movement Gallery" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-gray-900/40" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-3xl">
            <p className="text-blue-300 font-semibold text-sm tracking-widest uppercase mb-4">Illuminating paths to progress and possibility</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6">
              Our Impact Gallery
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl">
              Witness the transformative power of community empowerment through visual stories of progress, hope, and sustainable change across the communities we serve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/about" className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-3.5 rounded-xl font-semibold text-lg shadow-lg shadow-blue-600/25 hover:bg-blue-500 hover:shadow-xl transition-all duration-300">
                Learn Our Story
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center border-2 border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
                Get Involved
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Photo Gallery Grid ── */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Visual Stories</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Moments of Transformation</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Capturing the essence of community empowerment, sustainable development, and the pathways to progress we create together.</p>
          </div>

          {/* Main featured image */}
          <div className="mb-12">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80" alt="Community gathering showcasing collaborative solutions" className="w-full h-[400px] lg:h-[500px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="text-2xl font-bold text-white mb-2">Community Empowerment in Action</h3>
                <p className="text-gray-200 leading-relaxed">Local leaders collaborating to develop sustainable solutions that address unique community challenges while fostering long-term resilience and growth.</p>
              </div>
            </div>
          </div>

          {/* Gallery grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=800&q=80" alt="Evidence-based approach to sustainable development" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Evidence-Based Solutions</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">Our collaborative partnerships utilize data-driven approaches to illuminate pathways that create meaningful, lasting change in communities.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80" alt="Local leadership development and capacity building" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Leadership Development</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">Building sustainable capacity by fostering local leadership and empowering communities to navigate complex social and economic challenges.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80" alt="Sustainable solutions creating lasting positive impact" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Sustainable Impact</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">Witnessing the transformation as communities unlock their potential through innovative approaches to environmental and economic obstacles.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80" alt="Community programs fostering collaboration and growth" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Collaborative Programs</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">Programs designed to create collaborative solutions that address unique challenges while expanding possibilities for all community members.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80" alt="Guidance and resources for community empowerment" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Resource Access</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">Providing clarity and direction through access to the right guidance and resources that enable communities to create meaningful change.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80" alt="Progress and possibility through community engagement" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Expanded Possibilities</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">Every person and community has potential for growth. Our work focuses on illuminating pathways that lead to genuine progress and expanded possibilities.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ── TestimonialSection ── */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-8">Community Impact</p>
          {/* Star rating */}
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

      {/* ── StatsRow ── */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl sm:text-5xl font-extrabold text-white">50+</p>
              <p className="text-gray-400 mt-2 font-medium text-sm uppercase tracking-wide">Communities Served</p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-extrabold text-white">1,000+</p>
              <p className="text-gray-400 mt-2 font-medium text-sm uppercase tracking-wide">Lives Transformed</p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-extrabold text-white">25+</p>
              <p className="text-gray-400 mt-2 font-medium text-sm uppercase tracking-wide">Sustainable Projects</p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-extrabold text-white">100%</p>
              <p className="text-gray-400 mt-2 font-medium text-sm uppercase tracking-wide">Community-Led</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTABanner ── */}
      <section className="py-24 sm:py-32 bg-gradient-to-r from-blue-600 to-blue-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.1),transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Ready to Illuminate Your Path?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">Join us in creating sustainable solutions that empower communities and unlock potential for meaningful, lasting change.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-blue-700 px-10 py-4 rounded-xl font-semibold text-lg shadow-lg hover:bg-blue-50 hover:shadow-xl transition-all duration-300">
              <Link href="/contact">Start Your Journey</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-2 border-white/30 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}