import { Heart, BookOpen, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Our Mission
          </h2>

          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Millions of children are robbed of their childhood through forced labour and trafficking. Our mission is to
            protect every child's right to learn, play, and dream. Together, we can build a future free of exploitation.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-3">
          <Card className="border-2 transition-all hover:border-primary/50 hover:shadow-lg">
            <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Protect</h3>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                Safeguarding children from exploitation and ensuring their safety and well-being
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 transition-all hover:border-primary/50 hover:shadow-lg">
            <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/20">
                <BookOpen className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Educate</h3>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                Providing access to education and opportunities for every child to learn and grow
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 transition-all hover:border-primary/50 hover:shadow-lg">
            <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Empower</h3>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                Building communities that support and uplift children to reach their full potential
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
