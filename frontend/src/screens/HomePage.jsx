import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import Footer from '../components/Footer';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { RocketLaunchIcon, ShieldCheckIcon, LightBulbIcon } from '@heroicons/react/24/outline';

const HomePage = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: <RocketLaunchIcon className="h-8 w-8 text-blue-600" />,
      title: 'Launch Faster',
      description: 'Streamline your project management and bring your ideas to life quicker than ever before.'
    },
    {
      icon: <ShieldCheckIcon className="h-8 w-8 text-blue-600" />,
      title: 'Secure & Reliable',
      description: 'Your data is protected with enterprise-grade security, ensuring peace of mind.'
    },
    {
      icon: <LightBulbIcon className="h-8 w-8 text-blue-600" />,
      title: 'Stay Organized',
      description: 'Keep all your projects, tasks, and notes in one place for maximum productivity.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero 
          title="The Great App for Your Great Ideas"
          subtitle="Organize, manage, and track your projects with ease. Get started for free and turn your vision into reality."
          primaryAction={user ? { text: 'Go to Dashboard', href: '/dashboard' } : { text: 'Get Started Free', href: '/register' }}
          secondaryAction={{ text: 'Learn More', href: '#features' }}
        />
        
        <section id="features" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-base font-semibold text-blue-600 tracking-wide uppercase">Features</h2>
              <p className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">Everything You Need to Succeed</p>
              <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">A better way to manage your projects.</p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Ready to dive in?
            </h2>
            <p className="mt-4 text-xl text-gray-600">
              Start your journey to better project management today.
            </p>
            <div className="mt-8">
                <Button href="/register" size="lg">Get Started Now</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;