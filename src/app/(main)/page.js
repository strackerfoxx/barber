"use client";
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { SectionHeading } from '@/components/section-heading';
import { testimonials } from '@/lib/content';
import BusinessContact from '@/components/ReUsableComponents/BusinessContact';
import { useServices } from '@/hooks/useServices';
import Reviews from '@/components/ReUsableComponents/Reviews';

import { 
  Scissors, 
  MapPin, 
  Phone, 
  Clock, 
  ChevronRight, 
  Menu, 
  Facebook, 
  Twitter, 
  Instagram, 
  CheckCircle2,
  Calendar
} from 'lucide-react';



export default function BarbershopPage() {
   const { services } = useServices();
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-300 font-sans selection:bg-yellow-500/30 selection:text-yellow-200">
      
      {/* HEADER / NAVIGATION */}
      

      {/* HERO SECTION */}
      <main>
        <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <Image 
              src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80"
              alt="Barbershop Interior"
              fill
              className="object-cover object-center opacity-40"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent"></div>
          </div>

          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 uppercase tracking-tight">
              Elevate Your <span className="text-yellow-500">Style</span>
            </h1>
            <p className="text-lg md:text-xl text-neutral-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Experience the pinnacle of men&apos;s grooming. Where traditional craftsmanship meets modern style in an atmosphere of pure relaxation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="#booking" className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-400 text-neutral-950 px-8 py-4 rounded-sm font-bold transition-all uppercase tracking-wider">
                Book Appointment
              </a>
              <a href="#services" className="w-full sm:w-auto bg-transparent border border-neutral-700 hover:border-yellow-500 hover:text-yellow-500 text-white px-8 py-4 rounded-sm font-bold transition-all uppercase tracking-wider">
                View Services
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 bg-neutral-900 border-y border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative h-[600px] w-full rounded-sm overflow-hidden group">
                <Image 
                  src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                  alt="Barber at work"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10"></div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-yellow-500/10 rounded-full blur-3xl"></div>
              </div>
              
              <div>
                <h4 className="text-yellow-500 font-semibold tracking-widest uppercase mb-2 text-sm">Our Story</h4>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">More Than Just A Haircut</h2>
                <p className="text-neutral-400 mb-6 text-lg leading-relaxed">
                  Founded with a passion for the craft, our barbershop is a sanctuary for men who appreciate the finer details. We combine classic techniques with contemporary trends to deliver a grooming experience tailored entirely to you.
                </p>
                
                <ul className="space-y-4 mb-10">
                  {['Master Barbers with 10+ years experience', 'Premium, curated grooming products', 'Complimentary beverages with every service', 'Relaxing, luxury atmosphere'].map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-yellow-500 flex-shrink-0" />
                      <span className="text-neutral-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-3 gap-6 pt-8 border-t border-neutral-800">
                  <div>
                    <p className="text-3xl font-bold text-white">15+</p>
                    <p className="text-sm text-neutral-500 uppercase tracking-wider mt-1">Years Exp.</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-white">5k+</p>
                    <p className="text-sm text-neutral-500 uppercase tracking-wider mt-1">Happy Clients</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-white">4.9</p>
                    <p className="text-sm text-neutral-500 uppercase tracking-wider mt-1">Star Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES MENU */}
        <section id="services" className="py-24 bg-neutral-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h4 className="text-yellow-500 font-semibold tracking-widest uppercase mb-2 text-sm">Grooming Menu</h4>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Services</h2>
              <p className="text-neutral-400">Precision cuts, expert beard trims, and relaxing hot towel shaves. Discover our range of premium grooming services.</p>
            </div>

            <div className="my-12 grid gap-5 md:grid-cols-3">
            {services.slice(0, 3).map((service) => (
              <Card
                key={service.name}
                className="
                  group
                  relative
                  overflow-hidden
                  border-0
                  bg-white
                  shadow-none
                "
              >
                <div
                  className="
                    absolute
                    top-0
                    left-0
                    h-1
                    w-0
                    bg-black
                    transition-all
                    duration-300
                    group-hover:w-full
                  "
                />

              <CardContent className="p-8">
                <h3 className="tracking-tighter text-2xl font-black ">{service.name}</h3>
                  <p className="mt-3 min-h-24 text-md leading-7 text-muted-foreground">{service.description}</p>
                  <div className="mt-5 flex items-center justify-between text-sm font-bold text-white bg-neutral-800">
                    <span className='text-lg'>{service.durationMin} mins</span>
                    <span className='text-lg'>${service.price.toFixed(2)}</span>
                  </div>
                </CardContent>
              </Card>

                  
            ))}
          </div>
            
            <div className="text-center mt-12">
              <a href="#booking" className="inline-flex items-center gap-2 text-yellow-500 font-semibold hover:text-yellow-400 transition-colors uppercase tracking-wider">
                See Full Menu <ChevronRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </section>

        {/* TEAM SECTION */}
        <Reviews/>

        {/* GALLERY / OUR WORK */}
        <section id="gallery" className="py-24 bg-neutral-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h4 className="text-yellow-500 font-semibold tracking-widest uppercase mb-2 text-sm">Portfolio</h4>
                <h2 className="text-4xl md:text-5xl font-bold text-white">Our Work</h2>
              </div>
              <div className="hidden md:block">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                  <span>Follow us on Instagram</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1621605815971-fbc98d665033?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
              ].map((img, i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-sm group">
                  <Image 
                    src={img}
                    alt={`Haircut gallery ${i + 1}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Instagram className="w-8 h-8 text-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BOOKING / LOCATION SECTION */}
      <section className="p-5 my-20 bg-neutral-800" id="ubicacion">
        <BusinessContact />
      </section>

      </main>

    </div>
  );
}