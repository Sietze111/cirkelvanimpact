import { seo } from 'content/seo'
import Seo from 'components/seo/Seo'
import Hero from 'components/sections/Hero'
import ForWhom from 'components/sections/ForWhom'
import WhyBook from 'components/sections/WhyBook'
import DoubleImpact from 'components/sections/DoubleImpact'
import CircleStrip from 'components/sections/CircleStrip'
import WhatYouGet from 'components/sections/WhatYouGet'
import PracticeStories from 'components/sections/PracticeStories'
import AboutIepe from 'components/sections/AboutIepe'
import WorksheetsTeaser from 'components/sections/WorksheetsTeaser'
import TeamCta from 'components/sections/TeamCta'
import FinalCta from 'components/sections/FinalCta'
import ExperienceTeaser from 'components/sections/ExperienceTeaser'

export default function Home() {
  return (
    <>
      <Seo {...seo.home} />
      <Hero />
      <ForWhom />
      <WhyBook />
      <DoubleImpact />
      <CircleStrip />
      <WhatYouGet />
      <PracticeStories />
      <AboutIepe />
      <WorksheetsTeaser />
      <TeamCta />
      <FinalCta />
      <ExperienceTeaser />
    </>
  )
}
