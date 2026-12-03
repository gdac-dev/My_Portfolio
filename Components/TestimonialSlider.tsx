import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import ClientReview from "./ClientReview";
import { testimonials } from "@/data/testimonials";
import { useLanguage } from "@/context/LanguageContext";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1,
    slidesToSlide: 1,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 1,
    slidesToSlide: 1,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
    slidesToSlide: 1,
  },
};

// Our own arrow buttons: the library's default arrows download an icon font ("revicons")
// that delays text rendering. The carousel injects onClick into these elements.
const Arrow = ({ onClick, dir, label }: { onClick?: () => void; dir: "left" | "right"; label: string }) => (
  <button type="button" onClick={onClick} aria-label={label} className={`carousel-arrow carousel-arrow--${dir}`}>
    {dir === "left" ? <HiChevronLeft className="w-6 h-6" /> : <HiChevronRight className="w-6 h-6" />}
  </button>
);

const TestimonialSlider = () => {
  const { locale } = useLanguage();
  const fr = locale === "fr";

  return (
    <Carousel
      additionalTransfrom={0}
      arrows={true}
      customLeftArrow={<Arrow dir="left" label={fr ? "Avis précédent" : "Previous review"} />}
      customRightArrow={<Arrow dir="right" label={fr ? "Avis suivant" : "Next review"} />}
      autoPlay={true}
      autoPlaySpeed={5000}
      centerMode={false}
      infinite
      responsive={responsive}
      itemClass="item"
    >
      {testimonials.map((testimonial, index) => (
        <ClientReview
          key={index}
          image={testimonial.avatar}
          name={testimonial.name}
          role={testimonial.role}
          quote={testimonial.quote[locale]}
          rating={testimonial.rating}
        />
      ))}
    </Carousel>
  );
};

export default TestimonialSlider;
