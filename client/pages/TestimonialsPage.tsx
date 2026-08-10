import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { PageHero, StarRating } from "@/components/FreshiraUI";

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Community voices"
        title="Stories from the Freshira community"
        description="Experiences shared by customers and supply partners who value thoughtful sourcing and dependable service."
      />
      <section className="section-py">
        <div className="container grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="group relative overflow-hidden rounded-[1.5rem] border border-brand-100 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <Quote className="absolute -right-2 -top-2 h-20 w-20 rotate-12 text-brand-50 transition duration-300 group-hover:text-gold-50" />
              <div className="relative">
                <StarRating rating={testimonial.rating} />
                <p className="mt-6 font-display text-xl leading-8 text-brand-900">“{testimonial.text}”</p>
                <div className="mt-8 flex items-center gap-3 border-t border-brand-100 pt-5">
                  <img
                    src={`https://i.pravatar.cc/80?u=${testimonial.avatarSeed}`}
                    alt=""
                    className="h-11 w-11 rounded-full"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-sm font-bold text-brand-950">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="pb-16 sm:pb-24">
        <div className="container rounded-[2rem] bg-brand-950 p-8 text-center text-white sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-gold-300">Have a question?</p>
          <h2 className="mt-3 font-display text-3xl font-bold">Talk to the Freshira team.</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-brand-200">For product, sourcing, or order support, email support@freshira.com.</p>
          <Link to="/contact" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gold-400 px-5 py-3 text-sm font-bold text-brand-950 transition hover:bg-gold-300">Contact Freshira <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
