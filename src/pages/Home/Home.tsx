import React from 'react';
import { Hero } from '../../sections/Hero/Hero';
import { MarqueeTicker } from '../../components/MarqueeTicker/MarqueeTicker';
import { About } from '../../sections/About/About';
import { StatsCounter } from '../../sections/StatsCounter/StatsCounter';
import { EquipmentLab } from '../../sections/EquipmentLab/EquipmentLab';
import { Training } from '../../sections/Training/Training';
import { Trainers } from '../../sections/Trainers/Trainers';
import { Amenities } from '../../sections/Amenities/Amenities';
import { Membership } from '../../sections/Membership/Membership';
import { Gallery } from '../../sections/Gallery/Gallery';
import { Testimonials } from '../../sections/Testimonials/Testimonials';
import { Schedule } from '../../sections/Schedule/Schedule';
import { Faq } from '../../sections/Faq/Faq';
import { BrandStatement } from '../../sections/BrandStatement/BrandStatement';
import { FreeSession } from '../../sections/FreeSession/FreeSession';
import { Location } from '../../sections/Location/Location';

export const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <MarqueeTicker />
      <About />
      <StatsCounter />
      <EquipmentLab />
      <Training />
      <Trainers />
      <Amenities />
      <Membership />
      <Gallery />
      <Testimonials />
      <Schedule />
      <Faq />
      <BrandStatement />
      <FreeSession />
      <Location />
    </>
  );
};
