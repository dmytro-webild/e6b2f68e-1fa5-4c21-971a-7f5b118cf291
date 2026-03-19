"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import HeroBillboard from "@/components/sections/hero/HeroBillboard";
import FeatureCardTwentySix from "@/components/sections/feature/FeatureCardTwentySix";
import MediaAbout from "@/components/sections/about/MediaAbout";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import MetricCardTen from "@/components/sections/metrics/MetricCardTen";
import TestimonialCardFive from "@/components/sections/testimonial/TestimonialCardFive";
import BlogCardTwo from "@/components/sections/blog/BlogCardTwo";
import FaqSplitMedia from "@/components/sections/faq/FaqSplitMedia";
import ContactText from "@/components/sections/contact/ContactText";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { Award, BookOpen, CheckCircle, HelpCircle, Megaphone, Palette, Search, Sparkles, Star, TrendingUp, Workflow, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="compact"
      sizing="mediumLarge"
      background="circleGradient"
      cardStyle="solid"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="DeNitro"
          bottomLeftText="Digital Growth Partner"
          bottomRightText="hello@denitro.de"
          navItems={[
            { name: "Services", id: "services" },
            { name: "Projects", id: "projects" },
            { name: "Blog", id: "blog" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Websites That Win Trust and Turn Traffic Into Leads"
          description="Premium digital growth for ambitious brands. We combine world-class design, technical excellence, and strategic marketing to create websites that convert visitors into loyal customers."
          background={{ variant: "plain" }}
          tag="Digital Growth Partner"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Book a Call", href: "#contact" },
            { text: "View Our Work", href: "#projects" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/digital-laptop-working-global-business-concept_53876-23307.jpg"
          imageAlt="DeNitro digital agency creative workspace"
          mediaAnimation="slide-up"
          marqueeItems={[
            { type: "text-icon", text: "Design + Development", icon: Zap },
            { type: "text-icon", text: "PR & Marketing", icon: Megaphone },
            { type: "text-icon", text: "SEO/GEO", icon: Search },
            { type: "text-icon", text: "Brand Design", icon: Palette }
          ]}
          marqueeSpeed={35}
          showMarqueeCard={true}
          ariaLabel="Hero section showcasing DeNitro services"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwentySix
          title="Our Expertise"
          description="We build digital experiences that drive growth. Our integrated approach combines strategy, design, and technology to deliver measurable results."
          tag="What We Do"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              title: "Web Design & Development",              description: "Research-informed interfaces built in Webflow and WordPress. Responsive, fast, and conversion-optimized.",              imageSrc: "http://img.b2bpic.net/free-psd/style-design-template-web_23-2149197351.jpg?_wi=1",              imageAlt: "Web design and development showcase",              buttonIcon: ArrowRight,
              buttonHref: "#services"
            },
            {
              title: "SEO / GEO",              description: "Organic growth engineered for search and AI discovery. Proven strategies that improve rankings and drive qualified traffic.",              imageSrc: "http://img.b2bpic.net/free-vector/search-engine-optimization_24908-55720.jpg",              imageAlt: "SEO and GEO optimization dashboard",              buttonIcon: ArrowRight,
              buttonHref: "#services"
            },
            {
              title: "Brand Design",              description: "Visual systems built to scale with your business. From identity to marketing collateral, we create brands that resonate.",              imageSrc: "http://img.b2bpic.net/free-vector/brand-manual-template-design_23-2149874218.jpg",              imageAlt: "Brand identity design system",              buttonIcon: ArrowRight,
              buttonHref: "#services"
            },
            {
              title: "PR & Marketing",              description: "Brand presence that earns attention, not just impressions. Strategic campaigns that build authority and drive growth.",              imageSrc: "http://img.b2bpic.net/free-psd/style-design-template-web_23-2149197351.jpg?_wi=2",              imageAlt: "PR and marketing strategy campaign",              buttonIcon: ArrowRight,
              buttonHref: "#services"
            }
          ]}
          buttons={[
            { text: "Explore All Services", href: "#services" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Our core services and expertise"
        />
      </div>

      <div id="about" data-section="about">
        <MediaAbout
          title="How We Work"
          description="Our proven process transforms strategy into results. From discovery to launch and beyond, we remain committed to your growth."
          tag="Our Process"
          tagIcon={Workflow}
          tagAnimation="slide-up"
          buttons={[
            { text: "Start Your Project", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/frustrated-businesswomen-starting-argument-expressing-their-irritation_482257-123935.jpg"
          imageAlt="DeNitro team collaboration and process"
          useInvertedBackground={true}
          ariaLabel="Our proven workflow and process"
        />
      </div>

      <div id="projects" data-section="projects">
        <ProductCardOne
          title="Selected Work"
          description="Proven case studies spanning industries. Each project represents our commitment to excellence and measurable client success."
          tag="Case Studies"
          tagIcon={Award}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="bento-grid"
          animationType="slide-up"
          products={[
            {
              id: "rock-master",              name: "Rock Master Countertops",              price: "E-commerce / Webflow",              imageSrc: "http://img.b2bpic.net/free-photo/side-view-coloured-envelopes-success-plan-writings-magnifying-glass-spiral-notebook-gray-sand-background_179666-19963.jpg?_wi=1",              imageAlt: "Rock Master Countertops e-commerce website"
            },
            {
              id: "cherry-rewards",              name: "CHERRY Rewards",              price: "Telegram / Growth System",              imageSrc: "http://img.b2bpic.net/free-photo/side-view-coloured-envelopes-success-plan-writings-magnifying-glass-spiral-notebook-gray-sand-background_179666-19963.jpg?_wi=2",              imageAlt: "CHERRY Rewards gamified UX platform"
            },
            {
              id: "warrior-cats",              name: "Warrior Cats",              price: "Game UI / TON Wallet",              imageSrc: "http://img.b2bpic.net/free-photo/side-view-coloured-envelopes-success-plan-writings-magnifying-glass-spiral-notebook-gray-sand-background_179666-19963.jpg?_wi=3",              imageAlt: "Warrior Cats battle game interface"
            },
            {
              id: "course-center",              name: "Course Center",              price: "LMS / Gamification",              imageSrc: "http://img.b2bpic.net/free-photo/side-view-coloured-envelopes-success-plan-writings-magnifying-glass-spiral-notebook-gray-sand-background_179666-19963.jpg?_wi=4",              imageAlt: "Course Center e-learning platform"
            }
          ]}
          buttons={[
            { text: "View All Projects", href: "#projects" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Our selected portfolio and case studies"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTen
          title="Our Impact"
          description="Numbers that matter. These metrics represent the real value we deliver to our clients and partners."
          tag="By The Numbers"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="slide-up"
          metrics={[
            {
              id: "years",              title: "Years Building",              subtitle: "Experience",              category: "Heritage",              value: "8+"
            },
            {
              id: "clients",              title: "Happy Clients",              subtitle: "Across Industries",              category: "Satisfaction",              value: "120+"
            },
            {
              id: "raised",              title: "Raised For Clients",              subtitle: "Through Our Work",              category: "Impact",              value: "$28M"
            },
            {
              id: "projects",              title: "Successful Projects",              subtitle: "Completed",              category: "Portfolio",              value: "350+"
            }
          ]}
          buttons={[
            { text: "Discover Our Results", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Key metrics and accomplishments"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="What Our Clients Say"
          description="Real feedback from real partners who have experienced our work firsthand."
          tag="Client Testimonials"
          tagIcon={Star}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "1",              name: "Sarah Johnson",              date: "Mar 2026",              title: "Exceptional Results",              quote: "DeNitro transformed our online presence completely. Their strategic approach and attention to detail resulted in a 45% increase in qualified leads within the first three months.",              tag: "E-commerce",              avatarSrc: "http://img.b2bpic.net/free-photo/closeup-confident-asian-man-with-arms-crossed_1262-884.jpg",              avatarAlt: "Sarah Johnson CEO"
            },
            {
              id: "2",              name: "Michael Chen",              date: "Feb 2026",              title: "True Partners",              quote: "Working with DeNitro felt like having an extension of our team. They understood our vision and delivered a website that perfectly communicates our value.",              tag: "SaaS",              avatarSrc: "http://img.b2bpic.net/free-photo/successful-business-woman-with-arms-crossed-isolated-whit_1391-39.jpg",              avatarAlt: "Michael Chen Founder"
            },
            {
              id: "3",              name: "Emily Rodriguez",              date: "Jan 2026",              title: "Design Excellence",              quote: "The level of design sophistication and technical excellence is unmatched. Our conversion rates improved significantly after launch.",              tag: "Brand Design",              avatarSrc: "http://img.b2bpic.net/free-photo/close-up-competitive-employee_1098-2870.jpg",              avatarAlt: "Emily Rodriguez Marketing Director"
            },
            {
              id: "4",              name: "David Kim",              date: "Dec 2025",              title: "Exceeded Expectations",              quote: "DeNitro didn't just build our website—they built a platform that grows with us. Their ongoing optimization work keeps delivering results.",              tag: "Development",              avatarSrc: "http://img.b2bpic.net/free-photo/front-view-woman-sitting-chair_23-2149833734.jpg",              avatarAlt: "David Kim Product Manager"
            },
            {
              id: "5",              name: "Jessica Martinez",              date: "Nov 2025",              title: "Best Investment",              quote: "The ROI on our website investment was clear within the first month. DeNitro's team truly cares about client success.",              tag: "Marketing",              avatarSrc: "http://img.b2bpic.net/free-photo/closeup-confident-asian-man-with-arms-crossed_1262-884.jpg",              avatarAlt: "Jessica Martinez COO"
            },
            {
              id: "6",              name: "Thomas Anderson",              date: "Oct 2025",              title: "Professional & Reliable",              quote: "From initial consultation through post-launch support, DeNitro demonstrated professionalism and reliability every step of the way.",              tag: "Enterprise",              avatarSrc: "http://img.b2bpic.net/free-photo/successful-business-woman-with-arms-crossed-isolated-whit_1391-39.jpg",              avatarAlt: "Thomas Anderson CEO"
            }
          ]}
          buttons={[
            { text: "Read More Stories", href: "#testimonials" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Client testimonials and success stories"
        />
      </div>

      <div id="blog" data-section="blog">
        <BlogCardTwo
          title="Latest Insights"
          description="Stay informed with our latest articles on web design, digital strategy, and industry trends."
          tag="From The Blog"
          tagIcon={BookOpen}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="slide-up"
          blogs={[
            {
              id: "seo-lawyers",              category: "SEO",              title: "The Ultimate Guide to SEO for Lawyers and Law Firms (2026)",              excerpt: "The legal industry is one of the most competitive markets in search. Discover how law firms can use data-driven local and technical SEO to outrank competitors and secure high-value clients.",              imageSrc: "http://img.b2bpic.net/free-photo/analyzing-market-situation_1098-19491.jpg",              imageAlt: "SEO guide for law firms",              authorName: "DeNitro Team",              authorAvatar: "http://img.b2bpic.net/free-photo/closeup-confident-asian-man-with-arms-crossed_1262-884.jpg",              date: "Mar 06, 2026",              onBlogClick: undefined
            },
            {
              id: "restaurants",              category: "Web Design",              title: "Web Design for Restaurants: How to Turn Visitors into Diners (2026)",              excerpt: "Your restaurant's website is your digital storefront. Learn how to optimize menus, streamline the booking process, and improve local SEO to turn website visitors into loyal diners.",              imageSrc: "http://img.b2bpic.net/free-photo/happy-young-self-employed-woman-enjoying-free-wireless-internet-connection-sitting-front-generic-laptop-outdoor-cafe-joyful-female-using-notebook-computer-lunch-sidewalk-restaurant_273609-1925.jpg",              imageAlt: "Restaurant web design best practices",              authorName: "DeNitro Team",              authorAvatar: "http://img.b2bpic.net/free-photo/successful-business-woman-with-arms-crossed-isolated-whit_1391-39.jpg",              date: "Mar 06, 2026",              onBlogClick: undefined
            },
            {
              id: "website-cost",              category: "Strategy",              title: "How Much Does a Professional Website Cost in Germany in 2026?",              excerpt: "A realistic breakdown of professional website costs in Germany for 2026—what drives prices up or down, typical ranges, and how to choose the right partner.",              imageSrc: "http://img.b2bpic.net/free-photo/person-looking-finance-graphs_52683-116610.jpg",              imageAlt: "Website cost breakdown Germany 2026",              authorName: "DeNitro Team",              authorAvatar: "http://img.b2bpic.net/free-photo/close-up-competitive-employee_1098-2870.jpg",              date: "Mar 04, 2026",              onBlogClick: undefined
            }
          ]}
          buttons={[
            { text: "View All Posts", href: "#blog" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Latest blog posts and insights"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Any Questions?"
          description="We know choosing the right partner is critical. Here is what you need to know about working with us."
          tag="FAQ"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          mediaPosition="right"
          imageSrc="http://img.b2bpic.net/free-psd/flat-design-influencer-template_23-2150567431.jpg"
          imageAlt="FAQ section visual"
          faqsAnimation="slide-up"
          faqs={[
            {
              id: "timeline",              title: "How long does a typical project take?",              content: "Most websites launch in 4-8 weeks depending on scope. Discovery and strategy usually take 1-2 weeks, design 1-2 weeks, and build 2-3 weeks. Complex projects with custom integrations may take longer."
            },
            {
              id: "platforms",              title: "What platforms do you build on?",              content: "We primarily build on Webflow and WordPress, platforms that offer the best balance of flexibility, performance, and maintainability. We choose the right tool based on your specific project requirements."
            },
            {
              id: "startups",              title: "Do you work with early-stage startups?",              content: "Absolutely. We love working with startups. We offer scalable solutions and flexible engagement models designed for early-stage companies with growth ambitions."
            },
            {
              id: "seo-included",              title: "Is SEO included in every project?",              content: "Technical SEO is included in all our web development projects. Comprehensive SEO strategy and content optimization can be added as part of a separate engagement."
            },
            {
              id: "billing",              title: "How does billing work?",              content: "We offer flexible billing models including fixed-price projects, retainers, and time-and-materials engagements. We'll discuss the best approach during our initial consultation."
            },
            {
              id: "international",              title: "Do you work with clients outside Germany?",              content: "Yes, we work with clients worldwide. We're based in Hamburg but collaborate with companies across Europe, North America, and beyond."
            }
          ]}
          buttons={[
            { text: "Still Have Questions?", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Frequently asked questions"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to Build?"
          animationType="entrance-slide"
          useInvertedBackground={true}
          background={{ variant: "radial-gradient" }}
          buttons={[
            { text: "Start Project", href: "#contact" }
          ]}
          ariaLabel="Contact and project inquiry section"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Services",              items: [
                { label: "Web Design", href: "#services" },
                { label: "SEO & GEO", href: "#services" },
                { label: "Brand Design", href: "#services" },
                { label: "PR & Marketing", href: "#services" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About", href: "#about" },
                { label: "Projects", href: "#projects" },
                { label: "Blog", href: "#blog" },
                { label: "Careers", href: "#careers" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Imprint", href: "#imprint" },
                { label: "Privacy", href: "#privacy" },
                { label: "Terms", href: "#terms" }
              ]
            },
            {
              title: "Locations",              items: [
                { label: "Hamburg, Germany", href: "#contact" },
                { label: "hello@denitro.de", href: "mailto:hello@denitro.de" }
              ]
            }
          ]}
          bottomLeftText="© 2026 DeNitro. All rights reserved."
          bottomRightText="Operating from HAMBURG, DE"
          ariaLabel="Site footer with navigation and information"
        />
      </div>
    </ThemeProvider>
  );
}

// Import ArrowRight for feature buttons
import { ArrowRight } from "lucide-react";