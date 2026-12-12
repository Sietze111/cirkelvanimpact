import { seo } from 'content/seo'
import Seo from 'components/seo/Seo'
import Hero from 'components/sections/Hero'
import ForWhom from 'components/sections/ForWhom'
import Benefits from 'components/sections/Benefits'
import ReviewsTeaser from 'components/sections/ReviewsTeaser'
import AboutIepe from 'components/sections/AboutIepe'
import OrderBlock from 'components/sections/OrderBlock'

export default function Home() {
  return (
    <>
      <Seo {...seo.home} />
      <Hero />
      <ForWhom />
      <Benefits />
      <ReviewsTeaser />
      <AboutIepe />
      <OrderBlock tone="white" />
    </>
  )
}
