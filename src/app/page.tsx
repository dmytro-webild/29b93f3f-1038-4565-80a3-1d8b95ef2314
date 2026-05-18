"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Award, Clock, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSmallSizeMediumTitles"
        background="fluid"
        cardStyle="glass-elevated"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "Experience",
          id: "experience",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Reviews",
          id: "reviews",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Tides"
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardGallery
      background={{
        variant: "gradient-bars",
      }}
      title="Tides Restaurant"
      description="Entebbe’s Elegant Lakeside Dining Experience. Where breathtaking ambiance, fresh flavors, and luxury come together."
      tag="LAKESIDE ELEGANCE"
      buttons={[
        {
          text: "Reserve a Table",
          href: "#contact",
        },
        {
          text: "Explore Menu",
          href: "#menu",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/people-having-dinner-luxurious-restaurants_23-2151081849.jpg?_wi=1",
          imageAlt: "Tides Restaurant Exterior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-vegetables-served-black-plate-with-fork-knife-glass-rose-wine_181624-44594.jpg",
          imageAlt: "Tides Restaurant Atmosphere",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/grilled-vegetables-served-with-lavash-species_114579-2007.jpg",
          imageAlt: "Tides Restaurant Dining",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/view-island-aegean-sea-from-empty-restaurant_1268-15840.jpg",
          imageAlt: "Tides Restaurant View",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/wooden-table-ready-lunch_1203-1650.jpg",
          imageAlt: "Tides Restaurant Seating",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/setting-banquet-food-empty-elegant_1203-5687.jpg",
          imageAlt: "Tides Restaurant Sunset",
        },
      ]}
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="experience" data-section="experience">
      <AboutMetric
      useInvertedBackground={false}
      title="The Tides Experience"
      metrics={[
        {
          icon: Star,
          label: "Customer Rating",
          value: "4.5★",
        },
        {
          icon: Award,
          label: "Positive Reviews",
          value: "100+",
        },
        {
          icon: Clock,
          label: "Years Active",
          value: "5+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "Tallapia Fish",
          price: "$25",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-salmon-sauce-fried-eggplant_140725-2972.jpg?_wi=1",
          imageAlt: "Grilled Tallapia",
        },
        {
          id: "2",
          name: "Chicken Burger",
          price: "$18",
          imageSrc: "http://img.b2bpic.net/free-photo/sandwich-with-chicken-burger-tomatoes-cheese-lettuce_2829-16300.jpg?_wi=1",
          imageAlt: "Fried Chicken Burger",
        },
        {
          id: "3",
          name: "Cheesecake",
          price: "$12",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-little-yummy-cake-with-lemon-slices-candies-dark-background-biscuit-cake-fruit-citrus-sweet-cookie_140725-110250.jpg",
          imageAlt: "Creamy Cheesecake",
        },
        {
          id: "4",
          name: "Steak Special",
          price: "$35",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-raw-fishes-pepper-chopped-fresh-foods-white-plate-cutlery-set-ice-surface_179666-34197.jpg",
          imageAlt: "Steak",
        },
        {
          id: "5",
          name: "Pasta Carbonara",
          price: "$20",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-savory-eggplant-rolls-cooked-dish-with-lemon-slices-dark-desk-dinner-cooking-meal-citrus-oil-dish_140725-102029.jpg",
          imageAlt: "Carbonara",
        },
        {
          id: "6",
          name: "Caesar Salad",
          price: "$15",
          imageSrc: "http://img.b2bpic.net/free-photo/shrimp-linguine-pasta-with-basil-sun-dried-tomatoes_84443-94397.jpg",
          imageAlt: "Salad",
        },
      ]}
      title="Signature Favorites"
      description="Loved by guests, crafted with premium ingredients."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Outdoor Seating",
          author: "Atmosphere",
          description: "Relax with elegant seating and a calm lakeside atmosphere.",
          tags: [
            "Relaxing",
            "View",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/served-table-restaurant_93675-129573.jpg?_wi=1",
          imageAlt: "elegant restaurant interior design",
        },
        {
          id: "f2",
          title: "Premium Meals",
          author: "Quality",
          description: "Fresh premium meals served with style.",
          tags: [
            "Fresh",
            "Gourmet",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/people-having-dinner-luxurious-restaurants_23-2151081849.jpg?_wi=2",
          imageAlt: "elegant restaurant interior design",
        },
        {
          id: "f3",
          title: "Atmosphere",
          author: "Experience",
          description: "Relaxed luxury atmosphere for every occasion.",
          tags: [
            "Luxury",
            "Quiet",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/fried-salmon-sauce-fried-eggplant_140725-2972.jpg?_wi=2",
          imageAlt: "elegant restaurant interior design",
        },
      ]}
      title="Why People Love Tides"
      description="Crafted to impress with exceptional hospitality."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          handle: "@sarahj",
          testimonial: "The atmosphere is peaceful and luxurious. Perfect place to relax and enjoy quality food.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/gourmet-meal-served-with-wine_23-2148516896.jpg",
          imageAlt: "Gourmet meal served with wine",
        },
        {
          id: "2",
          name: "Michael C.",
          handle: "@mikec",
          testimonial: "Beautiful outdoor setup with delicious meals and excellent service.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/people-having-dinner-luxurious-restaurants_23-2151081849.jpg?_wi=3",
          imageAlt: "Gourmet meal served with wine",
        },
        {
          id: "3",
          name: "Emily R.",
          handle: "@emilyr",
          testimonial: "One of the most elegant dining experiences in Entebbe. Highly recommended.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/served-table-restaurant_93675-129573.jpg?_wi=2",
          imageAlt: "Gourmet meal served with wine",
        },
        {
          id: "4",
          name: "David K.",
          handle: "@davidk",
          testimonial: "Fresh ingredients and amazing staff.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/fried-salmon-sauce-fried-eggplant_140725-2972.jpg?_wi=3",
          imageAlt: "Gourmet meal served with wine",
        },
        {
          id: "5",
          name: "Jane D.",
          handle: "@janed",
          testimonial: "Truly a hidden gem in the city.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/sandwich-with-chicken-burger-tomatoes-cheese-lettuce_2829-16300.jpg?_wi=2",
          imageAlt: "Gourmet meal served with wine",
        },
      ]}
      showRating={true}
      title="Guest Impressions"
      description="Dining experiences worth sharing."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "1500+",
          title: "Happy Guests",
          items: [
            "Dinner service",
            "Lunch crowd",
          ],
        },
        {
          id: "m2",
          value: "50+",
          title: "Menu Items",
          items: [
            "Chef signature",
            "Daily specials",
          ],
        },
        {
          id: "m3",
          value: "100%",
          title: "Fresh Produce",
          items: [
            "Local sourcing",
            "Farm fresh",
          ],
        },
      ]}
      title="Our Impact"
      description="Excellence in numbers."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Marriott",
        "Entebbe Tourism",
        "Lake Victoria Club",
        "Gourmet Society",
        "Foodie Network",
        "Chef Association",
        "Local Farmers",
      ]}
      title="Trusted Partners"
      description="Collaborating for excellence."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Book Your Experience"
      description="Reserve a table for breakfast, lunch, or dinner."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Special requests or seating preferences?",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/classic-luxury-style-restaurant-with-tables-chairs_140725-9389.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="TIDES"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
