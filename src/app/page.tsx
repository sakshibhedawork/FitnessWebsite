import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Trainers from '@/components/Trainers';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import ClassSchedule from '@/components/ClassSchedule';
import BMICalculator from '@/components/BMICalculator';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <BMICalculator />
      <Trainers />
      <Pricing />
      <ClassSchedule />
      <Testimonials />
    </>
  );
}
