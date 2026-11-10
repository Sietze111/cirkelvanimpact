import { seo } from 'content/seo'
import Seo from 'components/seo/Seo'
import Hero from 'components/sections/Hero'
import ForWhom from 'components/sections/ForWhom'
import CoreInsight from 'components/sections/CoreInsight'
import CircleStrip from 'components/sections/CircleStrip'
import PracticalUse from 'components/sections/PracticalUse'
import ReviewsTeaser from 'components/sections/ReviewsTeaser'
import AboutIepe from 'components/sections/AboutIepe'
import FinalCta from 'components/sections/FinalCta'

export default function Home() {
  return (
    <>
      <Seo {...seo.home} />
      <Hero />
      <ForWhom />
      <CoreInsight />
      <CircleStrip />
      <PracticalUse />
      <ReviewsTeaser />
      <AboutIepe />
      <FinalCta />
    </>
  )
}
