export type Testimonial = {
  quote: string;
  attribution: string;
  context: string;
};

/** Add real, attributed client quotes only, with permission. */
export const testimonials: Testimonial[] = [];
