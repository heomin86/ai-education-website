/**
 * Footer Component
 * 
 * Brand-consistent footer with logo, navigation, social links,
 * and trust-building elements following brand guidelines.
 */

"use client"

import React from 'react'
import Link from 'next/link'
import { FooterLogo } from '@/components/brand/logo'
import { Button } from '@/components/ui/button'
import { 
  Twitter, 
  Linkedin, 
  Github, 
  Youtube, 
  Mail,
  MapPin,
  Phone,
  Award,
  Shield,
  Users,
  BookOpen
} from 'lucide-react'
import { brandVoice } from '@/lib/brand-system'

const footerSections = [
  {
    title: 'Learn',
    links: [
      { label: 'AI Fundamentals', href: '/courses/fundamentals' },
      { label: 'Machine Learning', href: '/courses/machine-learning' },
      { label: 'Deep Learning', href: '/courses/deep-learning' },
      { label: 'AI Ethics', href: '/courses/ethics' },
      { label: 'Learning Paths', href: '/paths' },
      { label: 'Certifications', href: '/certifications' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'API Reference', href: '/api' },
      { label: 'Community Forum', href: '/community' },
      { label: 'Success Stories', href: '/success-stories' },
      { label: 'Blog', href: '/blog' },
      { label: 'Webinars', href: '/webinars' }
    ]
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press Kit', href: '/press' },
      { label: 'Contact', href: '/contact' },
      { label: 'Partners', href: '/partners' },
      { label: 'Investors', href: '/investors' }
    ]
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center', href: '/help' },
      { label: 'Getting Started', href: '/getting-started' },
      { label: 'System Status', href: '/status' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' }
    ]
  }
]

const socialLinks = [
  { icon: Twitter, href: 'https://twitter.com/aieducation', label: 'Twitter' },
  { icon: Linkedin, href: 'https://linkedin.com/company/aieducation', label: 'LinkedIn' },
  { icon: Github, href: 'https://github.com/aieducation', label: 'GitHub' },
  { icon: Youtube, href: 'https://youtube.com/aieducation', label: 'YouTube' }
]

const trustBadges = [
  { icon: Award, text: 'Industry Certified' },
  { icon: Shield, text: 'SOC 2 Compliant' },
  { icon: Users, text: '50K+ Graduates' },
  { icon: BookOpen, text: 'Expert Instructors' }
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-neutral-900 text-white">
      {/* Newsletter Signup */}
      <div className="border-b border-neutral-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">
              Stay Updated with AI Education
            </h3>
            <p className="text-neutral-400 mb-8 max-w-2xl mx-auto">
              Get the latest AI learning resources, course updates, and industry insights 
              delivered to your inbox. Join thousands of AI professionals advancing their careers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <div className="flex-1">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <Button className="bg-primary hover:bg-primary/90 px-8">
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-neutral-500 mt-4">
              No spam. Unsubscribe anytime. Read our{' '}
              <Link href="/privacy" className="text-primary hover:underline">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-4">
            <div className="mb-6">
              <FooterLogo />
            </div>
            <p className="text-neutral-400 leading-relaxed mb-6 max-w-sm">
              {brandVoice.taglines.secondary}. Join thousands of professionals transforming 
              their careers through our expert-led AI education platform.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 text-sm text-neutral-400">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary" />
                <span>hello@aieducation.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-primary" />
                <span>San Francisco, CA</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-8">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="p-2 rounded-lg bg-neutral-800 text-neutral-400 hover:text-white hover:bg-primary transition-all duration-200"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {footerSections.map((section) => (
                <div key={section.title}>
                  <h4 className="font-semibold text-white mb-4">
                    {section.title}
                  </h4>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-neutral-400 hover:text-white transition-colors text-sm"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 pt-8 border-t border-neutral-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustBadges.map((badge, index) => (
              <div key={index} className="flex items-center gap-3 text-neutral-400">
                <badge.icon className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm font-medium">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-neutral-400 text-sm">
            © {currentYear} AI Education Platform. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6 text-sm">
            <Link href="/privacy" className="text-neutral-400 hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-neutral-400 hover:text-white transition-colors">
              Terms
            </Link>
            <Link href="/cookies" className="text-neutral-400 hover:text-white transition-colors">
              Cookies
            </Link>
            <Link href="/sitemap" className="text-neutral-400 hover:text-white transition-colors">
              Sitemap
            </Link>
          </div>
        </div>

        {/* Accessibility Statement */}
        <div className="mt-8 pt-6 border-t border-neutral-800 text-center">
          <p className="text-xs text-neutral-500">
            We're committed to making AI education accessible to everyone.{' '}
            <Link href="/accessibility" className="text-primary hover:underline">
              Accessibility Statement
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}