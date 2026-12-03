import { Button } from "@/components/ui/button";
import { googleReviewsUrl } from "@/data/site";

// Trustindex's trial ended, so reviews are shown by pointing visitors at the
// business's own Google profile instead of an expired third-party embed.
export function GoogleReviewsLink() {
  if (!googleReviewsUrl) return null;

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 border border-border bg-card px-6 py-10 text-center mr-11 lg:mr-auto sm:flex-row sm:justify-between sm:gap-10 sm:px-10 sm:text-left">
      <div className="flex items-center gap-5">
        <span className="font-display text-5xl leading-none text-cta sm:text-6xl">5.0</span>
        <div>
          <p className="font-display text-xl uppercase sm:text-2xl">Rated on Google</p>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">
            See what clients say about training with ReFormd.
          </p>
        </div>
      </div>
      <Button asChild variant="cta" size="xl" className="w-full shrink-0 sm:w-auto">
        <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer">
          Read our Google reviews
        </a>
      </Button>
    </div>
  );
}
