# AgriPulse - Smart Livestock Management Platform

![AgriPulse Logo](public/placeholder-logo.svg)

AgriPulse is a comprehensive livestock management platform designed to revolutionize modern farming through smart technology and data-driven insights. Built with Next.js 15, TypeScript, and Tailwind CSS, it provides farmers with powerful tools to monitor, manage, and optimize their livestock operations.

## 🌟 Features

### Real-Time Health Monitoring
- **Vital Signs Tracking**: Monitor temperature, weight, activity levels, and other key health metrics
- **Automated Health Alerts**: Get instant notifications for health issues and anomalies
- **Vaccination Schedules**: Manage and track vaccination schedules for all animals
- **Medical History**: Comprehensive records of treatments and health interventions

### Smart Feed Management
- **Custom Feeding Schedules**: Create personalized feeding plans for different animal types
- **Portion Tracking**: Monitor feed portions and inventory levels
- **Nutrition Analysis**: AI-powered recommendations for optimal nutrition
- **Cost Tracking**: Monitor feed costs and budget management

### Advanced Growth Analytics
- **Interactive Charts**: Visualize growth patterns and performance metrics
- **Performance Benchmarking**: Compare growth rates across your herd
- **Predictive Modeling**: Forecast growth trends and optimize outcomes
- **Comparative Analytics**: Analyze performance across different groups

### Veterinary Logs
- **Treatment Records**: Detailed logs of veterinary treatments and medications
- **Appointment Scheduling**: Manage veterinary appointments and visits
- **Lab Results**: Store and track diagnostic test results
- **Health Certificates**: Maintain compliance documentation

### Mobile-First Experience
- **Cross-Platform Access**: Responsive design works on all devices
- **Offline Capabilities**: Access data even without internet connection
- **Push Notifications**: Real-time alerts and updates
- **Voice Commands**: Hands-free operation for busy farmers

### Intuitive Modal Interfaces
- **Smooth Animations**: Framer Motion-powered transitions
- **Form Validation**: Real-time validation and error handling
- **Bulk Operations**: Efficient batch processing
- **Drag-and-Drop**: Easy file uploads and data management

## 🚀 Technology Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI Components
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **Theme**: next-themes (Dark/Light mode)
- **Deployment**: Vercel-ready

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/demonichacker/agripulse.git
   cd agripulse
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🏗️ Project Structure

```
agripulse/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── dashboard/         # Dashboard pages
│   │   ├── analytics/     # Growth analytics
│   │   ├── feed/          # Feed management
│   │   ├── livestock/     # Livestock overview
│   │   ├── settings/      # User settings
│   │   └── vetlogs/       # Veterinary logs
│   ├── features/          # Features page
│   ├── login/             # Authentication
│   ├── signup/            # Registration
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/            # Reusable components
│   ├── ui/               # UI components (shadcn/ui)
│   ├── dashboard/        # Dashboard-specific components
│   └── landing/          # Landing page components
├── lib/                  # Utilities and data
├── public/               # Static assets
└── styles/               # Additional styles
```

## 🎨 Design System

AgriPulse uses a modern design system with:
- **Color Palette**: Blue-to-green gradient theme
- **Typography**: Outfit font family
- **Components**: Radix UI primitives with custom styling
- **Animations**: Smooth transitions and micro-interactions
- **Responsive**: Mobile-first approach

## 📊 Dashboard Features

### Livestock Management
- Add, edit, and remove livestock entries
- Track individual animal profiles
- Monitor health status and alerts
- View detailed animal cards with images

### Feed Tracking
- Manage feeding schedules
- Track feed consumption
- Monitor inventory levels
- Generate feeding reports

### Analytics & Reporting
- Growth trend visualization
- Performance metrics
- Comparative analysis
- Export capabilities

### Veterinary Management
- Log veterinary visits
- Track treatments and medications
- Schedule appointments
- Maintain health records

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory:

```env
# Add your environment variables here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Theme Configuration
The app supports both light and dark themes using `next-themes`. Theme switching is available in the dashboard settings.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@agripulse.com or join our community discussions.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Charts from [Recharts](https://recharts.org/)

---

**AgriPulse** - Transforming livestock management for the digital age 🐄🌾