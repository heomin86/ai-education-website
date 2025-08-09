# 🚀 AI Education Website - Setup Guide

This guide will help you set up the complete authentication and payment system for the AI Education Website.

## ✅ Current Status

The authentication and payment system has been successfully implemented with:

- **🔐 Complete Authentication System** (Supabase)
- **💳 Payment Integration** (Toss Payments)
- **🛡️ Security Measures** (Rate limiting, input validation, audit logging)
- **📊 User Dashboard** (Subscription management, progress tracking)

## 🔧 Environment Setup

### 1. Copy Environment Configuration

The `.env.local` file contains placeholder values. You need to replace them with your actual credentials:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Toss Payments Configuration  
NEXT_PUBLIC_TOSS_CLIENT_KEY=your_toss_client_key
TOSS_SECRET_KEY=your_toss_secret_key

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_here
```

### 2. Supabase Project Setup

#### Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Copy your project URL and anon key from Settings > API
3. Update `.env.local` with your actual values

#### Database Schema
Run this SQL in your Supabase SQL Editor:

```sql
-- Create profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  subscription_tier TEXT DEFAULT 'free' CHECK (subscription_tier IN ('free', 'premium', 'enterprise')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create payments table
CREATE TABLE payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  payment_key TEXT NOT NULL UNIQUE,
  order_id TEXT NOT NULL UNIQUE,
  amount INTEGER NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'cancelled')),
  subscription_tier TEXT NOT NULL CHECK (subscription_tier IN ('premium', 'enterprise')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX profiles_email_idx ON profiles(email);
CREATE INDEX payments_user_id_idx ON payments(user_id);
CREATE INDEX payments_status_idx ON payments(status);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Payments policies
CREATE POLICY "Users can view their own payments" ON payments
  FOR SELECT USING (auth.uid() = user_id);

-- Trigger to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payments_updated_at BEFORE UPDATE ON payments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

#### Authentication Settings
1. In Supabase Dashboard, go to Authentication > Settings
2. Enable email confirmations (optional)
3. Configure OAuth providers (Google, GitHub) if needed
4. Set Site URL to `http://localhost:3000`
5. Add redirect URLs:
   - `http://localhost:3000/auth/callback`
   - `https://your-domain.com/auth/callback` (for production)

### 3. Toss Payments Setup

#### Create Toss Payments Account
1. Go to [Toss Payments Developer](https://docs.tosspayments.com/)
2. Create an account and get your API keys
3. Use sandbox keys for development
4. Update `.env.local` with your keys

#### Test Payment Flow
- Use test card numbers provided in Toss Payments documentation
- Test amounts: Use small amounts like 1,000 KRW for testing

## 🏗️ Development Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
npm start
```

## 🧪 Testing the System

### Authentication Flow
1. Visit `/auth/signup` to create an account
2. Check email for verification (if enabled)
3. Visit `/auth/signin` to login
4. Access `/dashboard` to see user dashboard

### Payment Flow
1. Login to your account
2. Visit `/subscription` page
3. Select a plan (Premium or Enterprise)
4. Complete payment using test card details
5. Check dashboard for updated subscription

### Protected Routes
- `/dashboard` - User dashboard
- `/subscription` - Subscription management
- `/profile` - User profile settings
- `/courses` - Course content (future implementation)

## 🛡️ Security Features

### Implemented Security Measures
- **Rate Limiting**: API and authentication endpoints
- **Input Sanitization**: All user inputs are sanitized
- **CSRF Protection**: Security headers on all API routes
- **Audit Logging**: Security events are logged
- **Password Validation**: Strong password requirements
- **Session Management**: Secure cookie handling

### Security Headers
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block
- Content Security Policy
- Referrer Policy

## 📊 File Structure

```
src/
├── app/
│   ├── api/payments/          # Payment API routes
│   ├── auth/                  # Authentication pages
│   ├── dashboard/             # User dashboard
│   └── subscription/          # Subscription page
├── components/
│   ├── auth/                  # Authentication components
│   ├── payments/              # Payment components
│   └── layout/                # Layout components  
├── lib/
│   ├── auth.ts               # Authentication utilities
│   ├── payments.ts           # Payment utilities
│   ├── security.ts           # Security utilities
│   ├── rate-limit.ts         # Rate limiting
│   └── supabase.ts           # Supabase configuration
└── middleware.ts             # Route protection
```

## 🚀 Production Deployment

### Environment Variables for Production
```bash
# Update with production values
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_production_service_key

NEXT_PUBLIC_TOSS_CLIENT_KEY=your_production_toss_key
TOSS_SECRET_KEY=your_production_toss_secret

NEXT_PUBLIC_APP_URL=https://your-domain.com
```

### Deployment Checklist
- [ ] Update all environment variables
- [ ] Configure Supabase for production domain
- [ ] Set up Toss Payments production keys
- [ ] Configure OAuth redirect URLs
- [ ] Enable SSL/TLS certificates
- [ ] Set up monitoring and logging
- [ ] Test payment flows thoroughly

## 🔍 Troubleshooting

### Common Issues

#### "Invalid URL" Error
- Check that Supabase URL doesn't contain placeholder values
- Ensure URL format: `https://project-id.supabase.co`

#### Authentication Not Working
- Verify Supabase anon key is correct
- Check Site URL in Supabase settings
- Confirm redirect URLs are configured

#### Payment Failures
- Verify Toss Payments keys are correct
- Check that webhook URLs are configured
- Use test card numbers for development

#### Database Errors
- Ensure RLS policies are correctly set up
- Verify table permissions
- Check foreign key relationships

### Debug Commands
```bash
# Type check
npm run type-check

# Build check  
npm run build

# Lint check
npm run lint
```

## 📞 Support

If you encounter issues:

1. Check the browser console for error messages
2. Review server logs for API errors
3. Verify environment variables are set correctly
4. Test with different browsers/incognito mode
5. Check Supabase and Toss Payments documentation

## 🎉 Success Criteria

You'll know the setup is complete when:

- ✅ Users can register and login successfully
- ✅ Email verification works (if enabled)
- ✅ OAuth login functions (Google/GitHub)
- ✅ Payment flow completes without errors
- ✅ Subscription tiers are updated correctly
- ✅ Dashboard displays user information
- ✅ Protected routes redirect unauthorized users
- ✅ Security measures are functioning

---

**Congratulations!** You now have a fully functional authentication and payment system ready for your AI Education Platform! 🚀