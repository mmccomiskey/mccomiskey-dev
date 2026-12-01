import { ArrowUpRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { profile } from '@/data/profile-data'

export function Projects() {
  if (!profile.projects || profile.projects.length === 0) {
    return null
  }

  return (
    <section className="flex flex-col gap-4 py-8">
      <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
      {profile.projects.map((project) => (
        <a
          key={project.name}
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className="block group"
        >
          <Card className="hover:bg-accent/50 transition-colors">
            <CardHeader className="flex flex-row items-start justify-between gap-2">
              <CardTitle className="text-base group-hover:underline">
                {project.name}
              </CardTitle>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground transition-colors" />
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <p className="text-sm text-muted-foreground">
                {project.description}
              </p>
              {project.tags && project.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </a>
      ))}
    </section>
  )
}
