import type { Festival } from "../lib/festivals";
export function Footer() {
  return (
    <footer aria-label="Site links">
      <a href="/">FestMagic</a>
      <a href="/templates">Wish library</a>
      <a href="/festivals">Calendar</a>
      <a href="/greeting-guide">Greeting guide</a>
      <a href="/faq">Help & FAQ</a>
      <a href="/editorial-guidelines">Editorial guidelines</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
      <a href="/privacy">Privacy & cookies</a>
      <a href="/terms">Terms</a>
    </footer>
  );
}
export function Guide({ page }: { page: Festival | "home" | "create" }) {
  return (
    <>
      <section className="paper guide" aria-label="Greeting guide">
        {page === "home" ? (
          <>
            <h2>A wish in your own words</h2>
            <p>
              Think of the person who made an ordinary day better this year.
              What did they do? That’s enough to start a greeting. Try “I still
              think about the tea you brought me on my first morning at work. I
              hope your holidays are just as warm.”
            </p>
            <nav aria-label="Choose a celebration">
              <a href="/christmas">Open Santa’s Christmas gift</a>
              <a href="/new-year">Watch the New Year fireworks</a>
            </nav>
            <h2>Which kind of greeting should I send?</h2>
            <p>
              Choose a link for someone who’ll enjoy unwrapping a gift or
              turning on the music. For a family group, a square picture keeps
              the message together in the chat. A tall image fills a phone
              story. Check that everyone pictured by name is comfortable with
              your audience before posting.
            </p>
            <a href="/templates">Find a wish in English, தமிழ் or हिन्दी</a>
            <a href="/countdown">Count down to 2027 in your time zone</a>
          </>
        ) : page === "christmas" ? (
          <>
            <h2>Turn a gift into a Christmas invitation</h2>
            <p>
              Open Santa’s present to read the wish. To make your own, pick a
              person and give them something to look forward to. “I’ve saved the
              star for you. Can we put it on the tree together on Friday?” works
              even if they’ll join by video.
            </p>
            <p>
              For a first Christmas away from home, try a familiar detail.
              Describe the smell of cake in the kitchen, then ask what’s cooking
              where they are. You can leave the recipient blank for a shared
              family greeting.
            </p>
            <a href="/christmas-wishes">Christmas wishes by recipient</a>
            <a href="/christmas-wishes-in-tamil" lang="ta">
              தமிழில் வாழ்த்துகள்
            </a>
            <a href="/christmas-wishes-in-hindi" lang="hi">
              हिन्दी में शुभकामनाएँ
            </a>
            <a href="/christmas-traditions">
              Four traditions for families near and far
            </a>
          </>
        ) : page === "new-year" ? (
          <>
            <h2>A midnight message for 2027</h2>
            <p>
              Write two sentences. In the first, thank someone for a particular
              moment in 2026. In the second, suggest one small thing to do
              together in January. Try “You made our rainy Sunday walks the best
              part of my week. Same path, new year?”
            </p>
            <p>
              For someone working through midnight, send a morning wish they can
              read after their shift. You can save the picture ahead of time.
              FestMagic leaves the timing and sending to you.
            </p>
            <a href="/new-year-wishes">Choose a New Year greeting</a>
            <a href="/inspirational-new-year-messages">
              Send a note of encouragement
            </a>
            <a href="/new-year-wishes-in-tamil" lang="ta">
              புத்தாண்டு வாழ்த்துகள்
            </a>
            <a href="/new-year-wishes-in-hindi" lang="hi">
              नए साल की शुभकामनाएँ
            </a>
            <a href="/countdown">Check midnight where you are</a>
          </>
        ) : (
          <>
            <a href="/greeting-guide">
              See a worked example from first draft to delivery
            </a>
            <h2>Before you share</h2>
            <p>
              Only your name is required. Choose a language and relationship to
              see a suggestion. Your own message replaces it and stays in the
              language you typed. Clear the message to return to suggestions.
            </p>
            <p>
              Check spelling in the preview. Create &amp; share saves your
              greeting and opens sharing options. It doesn’t send anything
              automatically. Keep the link if you want to return. Editing and
              saving creates another link, so ask for removal if an earlier
              version needs to come down.
            </p>
            <a href="/privacy">Who can see a greeting?</a>
            <a href="/contact">Request removal or report a problem</a>
          </>
        )}
      </section>
      <Footer />
    </>
  );
}
