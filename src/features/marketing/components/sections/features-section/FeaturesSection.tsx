"use client";

import {
  Search,
  Building2,
  Send,
  FolderOpen,
  CalendarCheck,
  Bot,
  ArrowUpRight,
} from "lucide-react";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import styles from "./FeaturesSection.module.css";

import SectionHeading from "../../ui/SectionHeading";

const features = [
  {
    icon: Search,
    number: "01",
    title: "Ausbildung Finder",
    description:
      "Discover Ausbildung opportunities that match your skills, interests, and career goals.",
    color: "#398EAC",
    bg: "#EAF4F7",
  },
  {
    icon: Building2,
    number: "02",
    title: "Company Tracker",
    description:
      "Save interesting companies, organize their details, and keep all your opportunities in one place.",
    color: "#568C99",
    bg: "#EDF5F3",
  },
  {
    icon: Send,
    number: "03",
    title: "Application Manager",
    description:
      "Track every application, monitor its status, and stay organized throughout the process.",
    color: "#8C7658",
    bg: "#F4F0E9",
  },
  {
    icon: FolderOpen,
    number: "04",
    title: "Document Organizer",
    description:
      "Keep your CV, certificates, translations, and other important documents organized.",
    color: "#398EAC",
    bg: "#EAF4F7",
  },
  {
    icon: CalendarCheck,
    number: "05",
    title: "Task Planner",
    description:
      "Manage important deadlines, plan your next steps, and never lose track of your progress.",
    color: "#568C99",
    bg: "#EDF5F3",
  },
  {
    icon: Bot,
    number: "06",
    title: "AI Assistant",
    description:
      "Get intelligent guidance to help you plan, organize, and move forward with confidence.",
    color: "#8C7658",
    bg: "#F4F0E9",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id='features'
      className='relative w-full overflow-hidden px-5 py-20 sm:px-8 sm:py-24 lg:py-28'
    >
      <div className='mx-auto max-w-6xl'>
        {/* Section Heading */}
        <SectionHeading
          eyebrow='WHAT YOU GET'
          title='Everything you need, all in one place.'
          description='From discovering opportunities to managing your applications, every step of your Ausbildung journey becomes easier to organize.'
        />

        {/* Features Carousel */}
        {/* Features Carousel */}
        <div className='relative mt-10 sm:mt-14'>
          {/* Yellow Glow Background */}
          <div
            className='
    pointer-events-none
    absolute left-1/2 top-1/2
    h-[320px] w-[320px]
    -translate-x-1/2 -translate-y-1/2
    rounded-full
    bg-[var(--sand)]/50
    blur-[100px]
    sm:h-[420px] sm:w-[420px]
    sm:blur-[130px]
  '
          />

          <Swiper
            modules={[Autoplay]}
            className={styles.featuresSwiper}
            loop={true}
            centeredSlides={true}
            slidesPerView={1.15}
            spaceBetween={16}
            speed={1000}
            autoplay={{
              delay: 2800,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2.15,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
          >
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <SwiperSlide key={feature.number}>
                  <div
                    className={`${styles.featureCard} group relative flex h-full min-h-[250px] flex-col rounded-2xl border border-[#E1E9E6] bg-white/85 p-6 sm:p-7`}
                  >
                    {/* Card Header */}
                    <div className='flex items-start justify-between'>
                      <div
                        className='flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110'
                        style={{
                          backgroundColor: feature.bg,
                          color: feature.color,
                        }}
                      >
                        <Icon size={22} strokeWidth={1.8} />
                      </div>

                      <span className='text-xs font-medium text-[#B3C0C0]'>
                        {feature.number}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className='mt-6'>
                      <h3 className='text-base font-semibold text-[#293A43] sm:text-lg'>
                        {feature.title}
                      </h3>

                      <p className='mt-3 text-sm leading-7 text-[#71838A]'>
                        {feature.description}
                      </p>
                    </div>

                    {/* Hover Accent */}
                    <div className='mt-auto flex justify-end pt-4'>
                      <ArrowUpRight
                        size={18}
                        className='text-[#B3C0C0] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#398EAC]'
                      />
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        {/* Bottom Note */}
        <div className='mt-8 flex flex-col items-center justify-center gap-3 text-center'>
          <p className='text-sm text-[#829197]'>
            Everything connected. One clear path forward.
          </p>

          <Link
            href='/sign-up'
            className='group inline-flex items-center gap-2 text-sm font-semibold text-[#398EAC] transition-colors hover:text-[#317F9C]'
          >
            Start your journey
            <ArrowUpRight
              size={16}
              className='transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
