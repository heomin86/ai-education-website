/**
 * Header Component
 * 
 * Brand-consistent navigation header with logo, navigation,
 * and branded call-to-action elements.
 */

"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, BookOpen, Users, Award, Play, User, LogOut, Settings, Crown } from 'lucide-react'
import { HeaderLogo } from '@/components/brand/logo'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'
import { useAuth } from '@/components/auth/auth-context'
import { AuthModal } from '@/components/auth/auth-modal'

interface NavItem {
  label: string
  href: string
  description?: string
  icon?: React.ComponentType<{ className?: string }>
}

interface NavSection {
  title: string
  items: NavItem[]
}

const navigation: NavSection[] = [
  {
    title: 'Courses',
    items: [
      {
        label: 'AI Fundamentals',
        href: '/courses/fundamentals',
        description: 'Start your AI journey with core concepts',
        icon: BookOpen
      },
      {
        label: 'Machine Learning',
        href: '/courses/machine-learning',
        description: 'Deep dive into ML algorithms and applications',
        icon: BookOpen
      },
      {
        label: 'Deep Learning',
        href: '/courses/deep-learning',
        description: 'Neural networks and advanced AI techniques',
        icon: BookOpen
      },
      {
        label: 'AI Ethics',
        href: '/courses/ethics',
        description: 'Responsible AI development and deployment',
        icon: BookOpen
      }
    ]
  },
  {
    title: 'Learning',
    items: [
      {
        label: 'Learning Paths',
        href: '/paths',
        description: 'Structured journeys from beginner to expert'
      },
      {
        label: 'Projects',
        href: '/projects',
        description: 'Hands-on projects to build your portfolio'
      },
      {
        label: 'Certifications',
        href: '/certifications',
        description: 'Industry-recognized credentials'
      }
    ]
  }
]

const quickLinks: NavItem[] = [
  { label: 'About', href: '/about' },
  { label: 'Community', href: '/community', icon: Users },
  { label: 'Success Stories', href: '/success-stories', icon: Award },
]

export function Header() {
  const { user, profile, signOut, isLoading } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin')

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen)
  const closeMobileMenu = () => setMobileMenuOpen(false)

  const openAuthModal = (mode: 'signin' | 'signup') => {
    setAuthModalMode(mode)
    setAuthModalOpen(true)
  }

  const getSubscriptionBadge = () => {
    const tier = profile?.subscription_tier || 'free'
    
    switch (tier) {
      case 'premium':
        return (
          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
            <Crown className="w-3 h-3 mr-1" />
            Premium
          </Badge>
        )
      case 'enterprise':
        return (
          <Badge variant="secondary" className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border-purple-200">
            <Crown className="w-3 h-3 mr-1" />
            Enterprise
          </Badge>
        )
      default:
        return null
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-neutral-200">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="inline-flex items-center">
              <HeaderLogo className="hover:opacity-80 transition-opacity" />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-8">
            {/* Main Navigation */}
            <div className="flex items-center space-x-8">
              {navigation.map((section) => (
                <div
                  key={section.title}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(section.title)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button className="flex items-center space-x-1 text-neutral-600 hover:text-primary transition-colors font-medium">
                    <span>{section.title}</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  
                  <AnimatePresence>
                    {activeDropdown === section.title && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-72 bg-card border border-neutral-200 rounded-lg shadow-lg p-2"
                      >
                        {section.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-start space-x-3 p-3 rounded-md hover:bg-neutral-50 transition-colors group"
                          >
                            {item.icon && (
                              <item.icon className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                            )}
                            <div>
                              <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                                {item.label}
                              </div>
                              {item.description && (
                                <div className="text-sm text-neutral-600 mt-1">
                                  {item.description}
                                </div>
                              )}
                            </div>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {/* Quick Links */}
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center space-x-1 text-neutral-600 hover:text-primary transition-colors font-medium"
                >
                  {link.icon && <link.icon className="w-4 h-4" />}
                  <span>{link.label}</span>
                </Link>
              ))}
            </div>

            {/* CTA Buttons / User Menu */}
            <div className="flex items-center space-x-3">
              {isLoading ? (
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-muted animate-pulse rounded-full"></div>
                  <div className="w-16 h-8 bg-muted animate-pulse rounded"></div>
                </div>
              ) : user ? (
                // Authenticated User Menu
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    {getSubscriptionBadge()}
                    <Link href="/dashboard">
                      <Button variant="ghost" size="sm" className="font-medium">
                        <User className="w-4 h-4 mr-2" />
                        대시보드
                      </Button>
                    </Link>
                  </div>
                  
                  <div
                    className="relative"
                    onMouseEnter={() => setActiveDropdown('user')}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-muted transition-colors">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-primary" />
                      </div>
                    </button>
                    
                    <AnimatePresence>
                      {activeDropdown === 'user' && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full right-0 mt-2 w-64 bg-card border border-neutral-200 rounded-lg shadow-lg p-2"
                        >
                          <div className="px-3 py-2 border-b border-muted mb-2">
                            <p className="font-medium text-sm">{profile?.full_name || user.email?.split('@')[0]}</p>
                            <p className="text-xs text-muted-foreground">{user.email}</p>
                            {getSubscriptionBadge() && (
                              <div className="mt-1">
                                {getSubscriptionBadge()}
                              </div>
                            )}
                          </div>
                          
                          <Link href="/dashboard" className="flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-muted transition-colors">
                            <User className="w-4 h-4" />
                            <span className="text-sm">대시보드</span>
                          </Link>
                          
                          <Link href="/profile" className="flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-muted transition-colors">
                            <Settings className="w-4 h-4" />
                            <span className="text-sm">설정</span>
                          </Link>
                          
                          {profile?.subscription_tier === 'free' && (
                            <Link href="/subscription" className="flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-muted transition-colors text-primary">
                              <Crown className="w-4 h-4" />
                              <span className="text-sm">업그레이드</span>
                            </Link>
                          )}
                          
                          <hr className="my-2" />
                          
                          <button 
                            onClick={signOut}
                            className="flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-muted transition-colors w-full text-left text-red-600"
                          >
                            <LogOut className="w-4 h-4" />
                            <span className="text-sm">로그아웃</span>
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              ) : (
                // Guest User Buttons
                <>
                  <Link href="/learning-demo">
                    <Button variant="ghost" size="sm" className="font-medium">
                      <Play className="w-4 h-4 mr-2" />
                      데모
                    </Button>
                  </Link>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => openAuthModal('signin')}
                    className="font-medium"
                  >
                    로그인
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={() => openAuthModal('signup')}
                    className="font-semibold shadow-sm"
                  >
                    시작하기
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-md text-neutral-600 hover:text-primary hover:bg-neutral-100 transition-colors"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-4 space-y-4 border-t border-neutral-200 mt-4">
                {/* Mobile Navigation Sections */}
                {navigation.map((section) => (
                  <div key={section.title} className="space-y-2">
                    <div className="font-semibold text-foreground px-2 py-1 bg-neutral-50 rounded-md">
                      {section.title}
                    </div>
                    {section.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeMobileMenu}
                        className="flex items-center space-x-3 px-2 py-2 text-neutral-600 hover:text-primary hover:bg-neutral-50 rounded-md transition-colors"
                      >
                        {item.icon && <item.icon className="w-5 h-5" />}
                        <div>
                          <div className="font-medium">{item.label}</div>
                          {item.description && (
                            <div className="text-sm text-neutral-500">
                              {item.description}
                            </div>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                ))}

                {/* Mobile Quick Links */}
                <div className="border-t border-neutral-200 pt-4 space-y-2">
                  {quickLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeMobileMenu}
                      className="flex items-center space-x-2 px-2 py-2 text-neutral-600 hover:text-primary hover:bg-neutral-50 rounded-md transition-colors"
                    >
                      {link.icon && <link.icon className="w-5 h-5" />}
                      <span className="font-medium">{link.label}</span>
                    </Link>
                  ))}
                </div>

                {/* Mobile CTA / User Actions */}
                <div className="border-t border-neutral-200 pt-4 space-y-3">
                  {user ? (
                    // Mobile authenticated user actions
                    <>
                      <div className="px-2 py-1 bg-muted/50 rounded-md">
                        <p className="text-sm font-medium">{profile?.full_name || user.email?.split('@')[0]}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                        {getSubscriptionBadge() && (
                          <div className="mt-1">
                            {getSubscriptionBadge()}
                          </div>
                        )}
                      </div>
                      <Link href="/dashboard" onClick={closeMobileMenu}>
                        <Button variant="outline" className="w-full justify-start">
                          <User className="w-4 h-4 mr-2" />
                          대시보드
                        </Button>
                      </Link>
                      {profile?.subscription_tier === 'free' && (
                        <Link href="/subscription" onClick={closeMobileMenu}>
                          <Button className="w-full justify-start bg-primary">
                            <Crown className="w-4 h-4 mr-2" />
                            업그레이드
                          </Button>
                        </Link>
                      )}
                      <Button 
                        variant="outline" 
                        className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
                        onClick={() => {
                          signOut()
                          closeMobileMenu()
                        }}
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        로그아웃
                      </Button>
                    </>
                  ) : (
                    // Mobile guest user actions
                    <>
                      <Link href="/learning-demo" onClick={closeMobileMenu}>
                        <Button variant="outline" className="w-full justify-center">
                          <Play className="w-4 h-4 mr-2" />
                          데모 보기
                        </Button>
                      </Link>
                      <Button 
                        variant="outline" 
                        className="w-full justify-center"
                        onClick={() => {
                          openAuthModal('signin')
                          closeMobileMenu()
                        }}
                      >
                        로그인
                      </Button>
                      <Button 
                        className="w-full justify-center font-semibold"
                        onClick={() => {
                          openAuthModal('signup')
                          closeMobileMenu()
                        }}
                      >
                        지금 시작하기
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      
      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        defaultMode={authModalMode}
      />
    </header>
  )
}