import { home } from 'content/home'
import Button from 'components/ui/Button'
import Container from 'components/ui/Container'
import Eyebrow from 'components/ui/Eyebrow'
import Section from 'components/ui/Section'

export default function ExperienceTeaser() {
  return (
    <Section tone="sand" ariaLabel="Ervaringen">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
          <div>
            <Eyebrow>{home.experience.eyebrow}</Eyebrow>
            <h2 className="mt-3 max-w-2xl text-3xl leading-[1.08] sm:text-4xl">
              {home.experience.title}
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-500">
              {home.experience.body}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:justify-self-end">
            <Button to={home.experience.primary.to} size="lg">
              {home.experience.primary.label}
            </Button>
            <Button
              to={home.experience.secondary.to}
              variant="secondary"
              size="lg"
            >
              {home.experience.secondary.label}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  )
}
