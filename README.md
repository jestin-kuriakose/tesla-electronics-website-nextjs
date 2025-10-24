# Tesla Electronics Website

A modern, professional single-page website for Tesla Electronics - a global industrial procurement and consulting company specializing in mechanical, electrical, and instrumentation products for the oil & gas industry.

## Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **SEO Optimized**: Meta tags, structured data, and semantic HTML
- **Contact Form**: Integrated email functionality with Resend
- **Performance**: Optimized images and code splitting
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod validation
- **Email**: Resend
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd tesla-website
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env.local`
   - Add your Resend API key:
```bash
cp .env.example .env.local
```

4. Get your Resend API key:
   - Sign up at [resend.com](https://resend.com)
   - Get your API key from [resend.com/api-keys](https://resend.com/api-keys)
   - Add it to `.env.local`:
```
RESEND_API_KEY=re_your_api_key_here
```

5. Update the email sender in `app/api/contact/route.ts`:
   - Line 17: Change `from` address to your verified domain
   - Or keep the default for testing

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

Build for production:

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Project Structure

```
tesla-website/
├── app/
│   ├── api/contact/          # Contact form API route
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout with metadata
│   └── page.tsx              # Main page component
├── components/
│   ├── sections/             # Page sections
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── GlobalReach.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   └── ui/                   # Reusable UI components
│       ├── Button.tsx
│       ├── Container.tsx
│       ├── Section.tsx
│       └── SectionHeading.tsx
├── lib/
│   ├── constants.ts          # App constants and data
│   └── utils.ts              # Utility functions
├── public/
│   └── images/logo/          # Logo files
└── package.json
```

## Sections

1. **Header**: Sticky navigation with smooth scroll
2. **Hero**: Eye-catching hero section with CTA
3. **About**: Company overview and value propositions
4. **Services**: Three main product categories
5. **How It Works**: 4-step process explanation
6. **Global Reach**: Markets and statistics
7. **Contact**: Contact form and information
8. **Footer**: Links and company details

## Customization

### Colors

Primary colors are defined in `app/globals.css`:
- Primary: #0F75BC (Tesla blue)
- Primary Dark: #0A5A94
- Secondary: #1A1A1A (Black)

### Content

Edit content in `lib/constants.ts`:
- Company information
- Services and products
- Process steps
- Navigation links

### Email Template

Customize the email template in `app/api/contact/route.ts`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Digital Ocean

## Contact Form Setup

To enable the contact form:

1. Sign up for [Resend](https://resend.com)
2. Verify your domain (or use their test domain)
3. Get your API key
4. Add to `.env.local`
5. Update the `from` email in `app/api/contact/route.ts`

## Future Enhancements

- Multi-page structure (ready to expand)
- Blog section
- Case studies/projects
- Client testimonials
- Language support
- Analytics integration

## Company Information

- **Company**: Tesla Electronics
- **Location**: Kitchener, ON, Canada
- **Email**: sales@teslaelectronics.ca
- **Phone**: 519-722-0063

## License

All rights reserved - Tesla Electronics
