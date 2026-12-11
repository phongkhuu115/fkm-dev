import { ShowOnEnterView } from "@/components/common"
import { SVG } from "@/components/ui/svg"

export const Quote = () => {
  return (
    <section className="flex justify-center" aria-label="Favorite quote">
      <ShowOnEnterView>
        <figure className="mx-auto w-full max-w-xl border border-primary bg-background px-8 py-8">
          <blockquote className="relative m-0 text-center text-sm text-white/80 sm:text-base">
            <span className="mb-4 flex justify-center text-primary" aria-hidden>
              <SVG path="icons.quote" className="h-5 w-8" />
            </span>
            <p className="m-0 leading-relaxed">
              Yesterday is history. Tomorrow is a mystery. Today is a gift.
            </p>
          </blockquote>
          <figcaption className="mt-5 text-right text-sm font-semibold leading-normal text-primary">
            — Kung Fu Panda (2008)
          </figcaption>
        </figure>
      </ShowOnEnterView>
    </section>
  )
}
