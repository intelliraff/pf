'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import BootSequence from '@/components/BootSequence'
import NavBar from '@/components/NavBar'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import SkillsSection from '@/components/SkillsSection'
import ProjectsSection from '@/components/ProjectsSection'
import ExperienceSection from '@/components/ExperienceSection'
import ContactSection from '@/components/ContactSection'
import SiteFooter from '@/components/SiteFooter'

const CyberCursor = dynamic(() => import('@/components/CyberCursor'), { ssr: false })
const ParticleField = dynamic(() => import('@/components/ParticleField'), { ssr: false })

export default function Page() {
  const [booted, setBooted] = useState(false)

  return (
    <>
      {!booted && <BootSequence onDone={() => setBooted(true)} />}

      {booted && (
        <>
          <CyberCursor />
          <div className="fixed inset-0 cyber-grid pointer-events-none z-0" />
          <ParticleField />
          <NavBar />
          <main>
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ExperienceSection />
            <ContactSection />
          </main>
          <SiteFooter />
        </>
      )}
    </>
  )
}
