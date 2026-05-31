"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Link, ShieldCheck, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="compact"
        sizing="largeSmallSizeLargeTitles"
        background="grid"
        cardStyle="gradient-mesh"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Products",
          id: "#products",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-psd/novacore-studio-business-card-design-template-template_23-2152009505.jpg"
      logoAlt="Apple Univers Logo"
      brandName="Apple Univers"
      button={{
        text: "Shop Now",
        href: "#products",
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-animated-grid",
      }}
      title="Luxury Tech Protection Meets Timeless Design"
      description="Curated premium cases and accessories for Apple, Samsung, and JBL. Elevate your device. Express your style."
      buttons={[
        {
          text: "Explore Collection",
          href: "#products",
        },
      ]}
      carouselItems={[
        {
          id: "carousel-item-1",
          imageSrc: "http://img.b2bpic.net/free-photo/smartphone-device-with-minimalist-monochrome-background_23-2150763305.jpg",
          imageAlt: "Sleek iPhone 15 Pro Max in luxurious leather case",
        },
        {
          id: "carousel-item-2",
          imageSrc: "http://img.b2bpic.net/free-photo/new-cellphone-with-transparent-cover-isolated-white-background_58702-4648.jpg",
          imageAlt: "Dynamic Samsung Galaxy S24 Ultra in clear case",
        },
        {
          id: "carousel-item-3",
          imageSrc: "http://img.b2bpic.net/free-photo/middle-aged-woman-with-fitness-tracker_23-2148204479.jpg",
          imageAlt: "Exquisite Apple Watch Ultra with braided solo loop",
        },
        {
          id: "carousel-item-4",
          imageSrc: "http://img.b2bpic.net/free-photo/wireless-earbuds-with-neon-cyberpunk-style-lighting_23-2151074260.jpg",
          imageAlt: "Premium JBL wireless earbuds with charging case",
        },
        {
          id: "carousel-item-5",
          imageSrc: "http://img.b2bpic.net/free-photo/tablet-with-blank-screen-chair_15879-293.jpg",
          imageAlt: "iPad Pro with Magic Keyboard and Apple Pencil",
        },
        {
          id: "carousel-item-6",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-happy-adult-playing-snow_23-2149103512.jpg",
          imageAlt: "Collection of luxury phone cases",
        },
      ]}
      autoPlay={true}
      autoPlayInterval={5000}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Beyond Ordinary Tech"
      description={[
        "At Apple Univers, we redefine luxury in tech. We curate an exclusive collection of premium cases and accessories for your Apple, Samsung, and JBL devices, hand-picking items that blend cutting-edge protection with timeless design.",
        "Our mission is to elevate your digital lifestyle. For the discerning tech enthusiast and corporate professional in Tunisia, we offer unparalleled access to authentic, design-forward products previously hard to find locally. Discover exclusivity, brand prestige, and a seamless shopping experience tailored to your aspirations.",
      ]}
      showBorder={false}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Sparkles,
          title: "Exclusive Design",
          description: "Access unique and sophisticated designs not found elsewhere, ensuring your device stands out.",
        },
        {
          icon: ShieldCheck,
          title: "Premium Materials",
          description: "Indulge in accessories crafted from the finest materials, offering superior protection and a luxurious feel.",
        },
        {
          icon: Link,
          title: "Seamless Integration",
          description: "Enjoy perfect compatibility and enhanced functionality across your Apple, Samsung, and JBL ecosystems.",
        },
      ]}
      title="Why Choose Our Curated Collection?"
      description="Experience the difference of premium quality and thoughtful design in every product."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      carouselMode="buttons"
      products={[
        {
          id: "p1",
          brand: "CASETiFY",
          name: "Carbon Fiber iPhone Case",
          price: "350 DT",
          rating: 5,
          reviewCount: "250",
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-smartphone-composition_23-2149437140.jpg",
          imageAlt: "Carbon Fiber iPhone Case",
        },
        {
          id: "p2",
          brand: "Samsung",
          name: "Leather Z Fold 5 Case",
          price: "480 DT",
          rating: 4,
          reviewCount: "180",
          imageSrc: "http://img.b2bpic.net/free-vector/abstract-shapes-trifold_23-2147556519.jpg",
          imageAlt: "Leather Samsung Z Fold 5 Case",
        },
        {
          id: "p3",
          brand: "Belkin",
          name: "3-in-1 Wireless Charger",
          price: "620 DT",
          rating: 5,
          reviewCount: "300",
          imageSrc: "http://img.b2bpic.net/free-photo/tourism-items-arrangement-view_23-2148909659.jpg",
          imageAlt: "3-in-1 Wireless Charger for Apple Devices",
        },
        {
          id: "p4",
          brand: "JBL",
          name: "Luxury Portable Speaker",
          price: "750 DT",
          rating: 4,
          reviewCount: "150",
          imageSrc: "http://img.b2bpic.net/free-photo/kitchen-faucet-water-aerator-metal-texture_169016-69557.jpg",
          imageAlt: "JBL Luxury Portable Speaker",
        },
        {
          id: "p5",
          brand: "Spigen",
          name: "iPhone Privacy Screen",
          price: "190 DT",
          rating: 4,
          reviewCount: "200",
          imageSrc: "http://img.b2bpic.net/free-photo/magnetic-cable-charging-smartphone-close-up_169016-15162.jpg",
          imageAlt: "iPhone Privacy Screen Protector",
        },
        {
          id: "p6",
          brand: "Peak Design",
          name: "Car Mount Pro",
          price: "280 DT",
          rating: 5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/young-digital-nomad-traveling-winter-time_23-2149207262.jpg",
          imageAlt: "Peak Design Car Mount Pro",
        },
      ]}
      title="Our Premium Selection"
      description="Explore the finest tech accessories from leading brands. Elevate your devices with unparalleled style and protection."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Dr. Amira Ben Ali",
          handle: "@amirabenali",
          testimonial: "The attention to detail in every case is simply exceptional. Apple Univers perfectly blends luxury with functionality. My iPhone feels truly protected and stylish.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-girl-talking-phone_23-2147605113.jpg",
        },
        {
          id: "t2",
          name: "Mr. Karim Jlassi",
          handle: "@karimjtech",
          testimonial: "Finally, a local store that understands premium tech. The Samsung accessories are top-tier, and the service is as exquisite as the products. Highly recommended!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-man-working-laptop_23-2148479522.jpg",
        },
        {
          id: "t3",
          name: "Ms. Selma Mansour",
          handle: "@selmadesigns",
          testimonial: "As a designer, aesthetics are everything. Apple Univers's collection is beautifully curated. My Apple Watch band is a conversation starter.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-working-computer-drinking-coffee_1303-27381.jpg",
        },
        {
          id: "t4",
          name: "Eng. Sami Kallel",
          handle: "@samik_eng",
          testimonial: "The durability of these cases is impressive, without compromising on elegance. It's an investment that truly protects my valuable devices. Flawless shopping experience.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-smiley-business-male_23-2148479546.jpg",
        },
        {
          id: "t5",
          name: "Mrs. Leila Fahem",
          handle: "@leilafahem",
          testimonial: "I appreciate the exclusivity and quality. The JBL accessories are fantastic. This is my go-to for all luxury tech needs in Tunisia.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-confident-businessman-posing-outside_74855-1183.jpg",
        },
      ]}
      showRating={true}
      title="What Our Valued Clients Say"
      description="Hear from affluent tech enthusiasts and professionals who trust Apple Univers for their premium accessories."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Google",
        "Apple",
        "Samsung",
        "JBL",
        "Qualcomm",
        "Microsoft",
        "LG",
      ]}
      title="Partnered with Industry Leaders"
      description="We proudly collaborate with the most reputable brands and innovators in the tech world."
      speed={50}
      showCard={false}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Our Commitment to Excellence"
      tag="Driven by Quality"
      metrics={[
        {
          id: "m1",
          value: "99.8%",
          description: "Customer Satisfaction",
        },
        {
          id: "m2",
          value: "24/7",
          description: "Premium Support",
        },
        {
          id: "m3",
          value: "1000+",
          description: "Curated Products",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Connect With Our Team"
      description="Have a question about a product or need personalized assistance? Reach out to our luxury tech specialists."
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
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/view-luxurious-golden-ring-felt-jewelry-display_23-2150329659.jpg"
      imageAlt="Luxurious tech store interior"
      mediaAnimation="slide-up"
      mediaPosition="left"
      buttonText="Send Message"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      logoSrc="http://img.b2bpic.net/free-psd/novacore-studio-business-card-design-template-template_23-2152009505.jpg"
      logoAlt="Apple Univers Logo"
      columns={[
        {
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Products",
              href: "#products",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
          ],
        },
        {
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "FAQ",
              href: "#",
            },
            {
              label: "Support",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Returns & Refunds",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Apple Univers. Elevate Your Tech."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
