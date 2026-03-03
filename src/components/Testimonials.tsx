import { TestimonialsSection } from "@/components/blocks/testimonials-with-marquee"

const testimonials = [
  {
    author: {
      name: "Sarah Chen",
      handle: "CFO, FinTech Corp",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
    },
    text: "80% reduction in processing time. The AI models integrated seamlessly into our existing infrastructure.",
  },
  {
    author: {
      name: "Michael Rodriguez",
      handle: "Managing Partner, Strategy Group",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    text: "Revolutionized our consulting practice. We can now deliver insights 5x faster than before.",
  },
  {
    author: {
      name: "Emma Thompson",
      handle: "HR Director, Global Services",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
    },
    text: "We identify top talent 5x faster. The Apollo AI model completely transformed our recruitment pipeline."
  },
  {
    author: {
      name: "David Park",
      handle: "VP Engineering",
      avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face"
    },
    text: "The API integration is flawless. We've reduced our development time by 60% since implementing this solution."
  }
]

export default function Testimonials() {
  return (
    <div className="relative z-10 py-10">
      <TestimonialsSection
        title="Trusted by Industry Leaders"
        description="See how our AI Business Models are transforming operations across the globe."
        testimonials={testimonials}
      />
    </div>
  )
}
