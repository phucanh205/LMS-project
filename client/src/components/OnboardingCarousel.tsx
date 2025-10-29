import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import illustration1 from '@assets/generated_images/Class_management_calendar_illustration_c285ce06.png';
import illustration2 from '@assets/generated_images/Students_learning_together_illustration_42e17496.png';
import illustration3 from '@assets/generated_images/Teacher_progress_tracking_illustration_951b0046.png';

interface Slide {
  image: string;
  title: string;
  subtitle: string;
}

const slides: Slide[] = [
  {
    image: illustration1,
    title: 'Manage Classes',
    subtitle: 'Tạo, chỉnh sửa và theo dõi tiến trình học tập của từng lớp chỉ với vài thao tác'
  },
  {
    image: illustration2,
    title: 'Track Progress',
    subtitle: 'Monitor student performance and engagement with comprehensive analytics'
  },
  {
    image: illustration3,
    title: 'Stay Organized',
    subtitle: 'Keep all your class materials, schedules, and assignments in one place'
  }
];

export default function OnboardingCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-full flex flex-col items-center justify-center p-12 bg-gradient-to-br from-blue-50 to-green-50">
      <div className="max-w-md w-full">
        <div className="relative mb-8">
          <img
            src={slides[currentSlide].image}
            alt={slides[currentSlide].title}
            className="w-full h-auto rounded-2xl transition-opacity duration-500"
          />
        </div>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-3">
            {slides[currentSlide].title}
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {slides[currentSlide].subtitle}
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 mb-6">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              data-testid={`carousel-dot-${index}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'w-8 bg-primary'
                  : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="flex items-center justify-center gap-2">
          <button
            onClick={prevSlide}
            data-testid="carousel-prev"
            className="p-2 rounded-full hover-elevate active-elevate-2 bg-background/50 border border-border"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextSlide}
            data-testid="carousel-next"
            className="p-2 rounded-full hover-elevate active-elevate-2 bg-background/50 border border-border"
            aria-label="Next slide"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
