import { Lock } from "lucide-react"
import { SecondaryButton } from "@/components/ui/button"

interface ReadyToBeginProps {
  title?: string
  description?: string
  buttonText?: string
  footerText?: string
}

export function ReadyToBegin({
  title = "Ready to Begin?",
  description = "Request invitation to Sanctum's trusted circle.",
  buttonText = "Request Access",
  footerText = "Invitation-only. Trusted access for matters of ultimate importance.",
}: ReadyToBeginProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-6 text-3xl font-light tracking-tight md:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mb-8 max-w-[40rem] text-lg leading-relaxed text-muted-foreground">
          {description}
        </p>
        <div className="flex flex-col items-center gap-4">
          <SecondaryButton size="lg">
            {buttonText}
          </SecondaryButton>
          <p className="flex items-center justify-center gap-2 text-sm italic text-muted-foreground">
            <Lock className="h-4 w-4" />
            {footerText}
          </p>
        </div>
      </div>
    </section>
  )
}
