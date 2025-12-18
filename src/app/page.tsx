'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Star, Clock, MapPin, Phone, ChevronDown, Utensils, Award, Calendar } from 'lucide-react'

export default function Home() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      
      const sections = ['home', 'menu', 'about', 'contact']
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      
      if (current) setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  const menuItems = [
    {
      name: "Le Signature Wagyu",
      description: "Premium wagyu beef patty with black truffle aioli, aged cheddar, caramelized onions, brioche bun",
      price: "$48",
      badge: "Chef's Special",
      popular: true
    },
    {
      name: "Le Gold Standard",
      description: "Dry-aged beef with foie gras, golden brioche, black truffle, 24k gold leaf",
      price: "$68",
      badge: "Luxury",
      popular: false
    },
    {
      name: "Le Forestier",
      description: "Wild mushroom patty with truffle oil, gruyère, arugula, garlic confit",
      price: "$42",
      badge: "Vegetarian",
      popular: false
    },
    {
      name: "Le Mer",
      description: "Lobster and crab cake patty with citrus aioli, avocado, microgreens",
      price: "$58",
      badge: "Seafood",
      popular: true
    },
    {
      name: "Le Classique",
      description: "Prime beef with heritage bacon, aged white cheddar, tomato confit, secret sauce",
      price: "$38",
      badge: "Original",
      popular: false
    },
    {
      name: "Le Volaille",
      description: "Free-range chicken with herb butter, brie, fig jam, prosciutto",
      price: "$44",
      badge: "Poultry",
      popular: false
    }
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-wider text-yellow-500">
            MAISON BURGER
          </div>
          <div className="hidden md:flex space-x-8">
            {['home', 'menu', 'about', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`capitalize transition-all duration-300 hover:text-yellow-500 ${activeSection === section ? 'text-yellow-500' : 'text-gray-300'}`}
              >
                {section}
              </button>
            ))}
          </div>
          <Button 
            onClick={() => scrollToSection('contact')}
            className="bg-yellow-500 text-black hover:bg-yellow-400 transition-all duration-300"
          >
            Reserve Table
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/hero-burger.jpg" 
            alt="Hero Burger"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="mb-6">
            <Badge className="bg-yellow-500 text-black px-6 py-2 text-sm font-semibold">
              MICHELIN GUIDE RECOMMENDED
            </Badge>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
            MAISON
            <br />
            <span className="text-yellow-500">BURGER</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
            Where culinary artistry meets the ultimate burger experience
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => scrollToSection('menu')}
              size="lg"
              className="bg-yellow-500 text-black hover:bg-yellow-400 text-lg px-8 py-6"
            >
              Explore Menu
            </Button>
            <Button 
              onClick={() => scrollToSection('contact')}
              size="lg"
              variant="outline"
              className="border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black text-lg px-8 py-6"
            >
              Make Reservation
            </Button>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-yellow-500" />
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Badge className="bg-yellow-500 text-black px-4 py-2 mb-4">
              Gourmet Collection
            </Badge>
            <h2 className="text-5xl font-bold mb-4">
              Our <span className="text-yellow-500">Menu</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Each creation is a masterpiece, crafted with the finest ingredients and culinary precision
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item, index) => (
              <Card 
                key={index} 
                className="bg-gray-900 border-gray-800 hover:border-yellow-500 transition-all duration-300 hover:transform hover:scale-105 group"
              >
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-semibold">{item.name}</h3>
                        {item.popular && <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />}
                      </div>
                      <Badge variant="secondary" className="text-xs mb-3">
                        {item.badge}
                      </Badge>
                    </div>
                    <div className="text-2xl font-bold text-yellow-500">
                      {item.price}
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-950">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-yellow-500 text-black px-4 py-2 mb-4">
                Our Story
              </Badge>
              <h2 className="text-5xl font-bold mb-6">
                Culinary <span className="text-yellow-500">Excellence</span>
              </h2>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                Founded in 2020, Maison Burger redefines the burger experience through French culinary techniques 
                and the world's finest ingredients. Our chef brings three Michelin-starred experience to every creation.
              </p>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                Each burger is a journey of flavors, where premium wagyu meets black truffle, where traditional 
                techniques embrace modern innovation. This is not just food – this is art on a plate.
              </p>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <Award className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold">3</div>
                  <div className="text-sm text-gray-400">Michelin Stars</div>
                </div>
                <div className="text-center">
                  <Utensils className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold">50+</div>
                  <div className="text-sm text-gray-400">Artisanal Items</div>
                </div>
                <div className="text-center">
                  <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold">4.9</div>
                  <div className="text-sm text-gray-400">Guest Rating</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/restaurant-interior.jpg" 
                alt="Restaurant Interior"
                className="rounded-lg w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-yellow-500 text-black p-6 rounded-lg">
                <div className="text-2xl font-bold mb-1">Open Daily</div>
                <div className="text-sm">5:00 PM - 11:00 PM</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <Badge className="bg-yellow-500 text-black px-4 py-2 mb-4">
              Reservations
            </Badge>
            <h2 className="text-5xl font-bold mb-4">
              Book Your <span className="text-yellow-500">Experience</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Join us for an unforgettable culinary journey
            </p>
          </div>

          <Card className="bg-gray-900 border-gray-800 p-8">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <MapPin className="w-5 h-5 text-yellow-500" />
                  <div>
                    <div className="font-semibold">Location</div>
                    <div className="text-gray-400">123 Rue de la Gastronomie, Paris 75001</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Clock className="w-5 h-5 text-yellow-500" />
                  <div>
                    <div className="font-semibold">Hours</div>
                    <div className="text-gray-400">Tuesday - Sunday: 5:00 PM - 11:00 PM</div>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-yellow-500" />
                  <div>
                    <div className="font-semibold">Reservations</div>
                    <div className="text-gray-400">+33 1 42 68 53 00</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Calendar className="w-5 h-5 text-yellow-500" />
                  <div>
                    <div className="font-semibold">Booking</div>
                    <div className="text-gray-400">Advanced reservations recommended</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center">
              <Button size="lg" className="bg-yellow-500 text-black hover:bg-yellow-400 w-full md:w-auto px-12 py-6 text-lg">
                Make Reservation Now
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12 px-6">
        <div className="container mx-auto text-center">
          <div className="text-2xl font-bold tracking-wider text-yellow-500 mb-4">
            MAISON BURGER
          </div>
          <p className="text-gray-400 mb-8">
            Where every bite is a masterpiece
          </p>
          <div className="text-sm text-gray-500">
            © 2024 Maison Burger. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}