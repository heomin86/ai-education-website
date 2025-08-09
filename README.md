# AI Education Website

A modern, interactive AI education platform built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern UI/UX**: Beautiful, responsive design with smooth animations
- **AI-Powered Learning**: Personalized learning paths and recommendations
- **Interactive Content**: Hands-on coding exercises and projects
- **Progress Tracking**: Comprehensive learning analytics and progress visualization
- **Course Management**: Structured curriculum with modules and lessons
- **Community Features**: Expert mentorship and peer collaboration
- **Certification**: Industry-recognized certificates upon completion

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **UI Components**: Radix UI, Lucide React
- **State Management**: Zustand
- **Authentication**: NextAuth.js
- **Database**: Prisma ORM with PostgreSQL
- **Deployment**: Vercel

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-education-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your environment variables in `.env.local`

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js 14 App Router
│   ├── (auth)/            # Auth route group
│   ├── courses/           # Course pages
│   ├── dashboard/         # User dashboard
│   ├── api/               # API routes
│   └── globals.css        # Global styles
├── components/            # Reusable UI components
│   ├── ui/                # Base UI components
│   ├── forms/             # Form components
│   ├── learning/          # Learning-specific components
│   └── layout/            # Layout components
├── lib/                   # Utility functions
├── hooks/                 # Custom React hooks
├── stores/                # State management (Zustand)
├── types/                 # TypeScript type definitions
└── styles/                # CSS modules and Tailwind
```

## 🎨 Design System

The project uses a comprehensive design system with:

- **Colors**: AI-themed palette with purples, blues, and gradients
- **Typography**: Inter and Poppins fonts with clear hierarchy
- **Components**: Consistent, accessible UI components
- **Animations**: Smooth transitions and micro-interactions
- **Responsive**: Mobile-first design approach

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Code Quality

The project includes:
- ESLint configuration for code linting
- Prettier for code formatting
- TypeScript for type safety
- Strict mode enabled

## 🚀 Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables
4. Deploy automatically on every push

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from modern educational platforms
- Icons from Lucide React
- Animations powered by Framer Motion
- UI components built with Radix UI

## 📞 Support

For support, email [support@aieducation.com](mailto:support@aieducation.com) or join our Discord community.