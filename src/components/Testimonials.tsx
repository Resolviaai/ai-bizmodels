import { TestimonialsSection } from "@/components/blocks/testimonials-with-marquee"

const testimonials = [
  {
    author: {
      name: "Rohit M.",
      handle: "Founder, FlowLog",
      avatar: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=150&h=150&fit=crop&crop=face"
    },
    text: "I've been running a video editing agency for 4 years. I've watched editors get blocked after delivering. Clients disappear after 3 revisions. 'I'll pay you after' turn into nothing. I built FlowLog because editors deserve real protection, not just hope.",
  },
  {
    author: {
      name: "Arjun K.",
      handle: "Freelance Video Editor",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    text: "Lost ₹45,000 on a single project last year. Client took the final cut and ghosted me. If FlowLog existed back then, that never would have happened. The credit lock system is exactly what this industry needs.",
  },
  {
    author: {
      name: "Priya S.",
      handle: "YouTube Editor",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
    },
    text: "I edit for 6 YouTubers. Tracking payments across WhatsApp messages and UPI screenshots was a nightmare. FlowLog keeps everything in one place. I can finally see who owes me what.",
  },
  {
    author: {
      name: "Vikram T.",
      handle: "Motion Graphics Designer",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    text: "The watermarked preview feature is genius. My clients can review the full video without being able to download it. No more 'let me just check on my end' and then disappearing.",
  },
  {
    author: {
      name: "Sneha R.",
      handle: "Freelance Editor & Colorist",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
    text: "Three clients ghosted me in one month. I was ready to quit freelancing. FlowLog's escrow system means I never start work until the money is locked. Game changer for my mental health too.",
  },
  {
    author: {
      name: "Karan D.",
      handle: "Agency Owner, EditHouse",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    },
    text: "We onboarded our team of 8 editors onto FlowLog. Revision tracking alone saved us 5+ hours a week. The client portal makes us look way more professional than sending Google Drive links.",
  },
  {
    author: {
      name: "Meera J.",
      handle: "Short-form Content Editor",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
    },
    text: "I edit Reels and Shorts for brands. They'd always say 'we'll pay after posting.' Now with FlowLog, credits are locked before I even open Premiere. No more chasing invoices.",
  },
  {
    author: {
      name: "Aditya P.",
      handle: "Wedding Film Editor",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face"
    },
    text: "Wedding clients are the worst for ghosting after delivery. FlowLog's approval-based payment release means I get paid the moment they say 'looks great.' No more follow-up emails.",
  },
]

export default function Testimonials() {
  return (
    <div className="relative z-10 py-4 md:py-10">
      <TestimonialsSection
        title="Built By Someone Who's Been In Your Shoes"
        description="Created specifically for editors who are tired of getting burned."
        testimonials={testimonials}
      />
    </div>
  )
}
