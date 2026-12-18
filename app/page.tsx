import { PortfolioSite } from '@/components/portfolio-site'
import { cms } from '@/lib/cms'

export default async function Home() {
  const [profileEntry, allProjects, allSkills] = await Promise.all([
    cms.getEntry('profile', 'me'),
    cms.getEntries('projects'),
    cms.getEntries('skills'),
  ])

  if (!profileEntry) {
    throw new Error('Falta el perfil .v0-cms/profile/me.md')
  }

  return (
    <PortfolioSite
      profile={profileEntry.data}
      projects={allProjects.filter((project) => project.data.status === 'published')}
      skills={allSkills.filter((skill) => skill.data.status === 'published')}
    />
  )
}
