import Link from "next/link";

export default function Body() {
  return (
    <>
      <p>
        Search for the best IT company in Ahmedabad and you will get pages of agencies, directories and “top 10” lists,
        most of them saying the same thing. The best company for you is the one that has solved a problem like yours,
        explains its work clearly and stays reachable after launch. This guide shows you how to check for that.
      </p>
      <p>
        We should be upfront: Mind2Pixel is a digital agency in Ahmedabad, so we are one of the companies you might be
        comparing. We have not ranked ourselves here. Use the same checklist on us.
      </p>

      <h2>Start with the problem, not the company</h2>
      <p>“IT company” covers very different kinds of work. Before you contact anyone, write down which of these you need:</p>
      <ul>
        <li><strong>A website or online store</strong> that presents your business and brings in enquiries or orders.</li>
        <li><strong>Custom software</strong>, such as a dealer portal, booking system or internal tool.</li>
        <li><strong>Digital marketing</strong>, including social media management, advertising and SEO.</li>
        <li><strong>Automation</strong>, such as replying to WhatsApp enquiries and sending reminders.</li>
        <li><strong>IT support</strong> for networks, hardware and office systems.</li>
      </ul>
      <p>
        Few companies are equally strong at all five. A firm that is excellent at network support may be a poor choice
        for an online store. Two or three sentences about your goal will also get you far more accurate quotes.
      </p>

      <h2>How to read a “Top 10 IT Company in Ahmedabad” list</h2>
      <p>
        These lists are a reasonable place to find names, but not a verdict. Some are written by a company that places
        itself first, and some directories sell better positions. Before you trust one, check:
      </p>
      <ul>
        <li>Who published it, and do they appear on it?</li>
        <li>Does it explain how companies were chosen?</li>
        <li>Are any entries marked as sponsored or featured?</li>
        <li>Does it say what each company is good at, or only repeat its slogan?</li>
      </ul>
      <p>Take three or four names that match your need, then do your own checking.</p>

      <h2>Seven checks before you shortlist</h2>
      <h3>1. Open the portfolio links</h3>
      <p>
        Visit the live websites on your phone. Do they load quickly? Can you find a phone number? Ask what the company
        did on each project, because “we worked on it” can mean the whole build or one small change.
      </p>
      <h3>2. Look for work similar to yours</h3>
      <p>
        It does not have to be the same industry. A catalogue for a food brand and one for a packaging manufacturer have
        a lot in common. You can see how we present ours in <Link href="/portfolio/">our portfolio</Link>.
      </p>
      <h3>3. Notice the questions they ask you</h3>
      <p>
        A good partner asks about your customers and goals before talking about technology. A price with no questions
        usually means a template, whatever the proposal calls it.
      </p>
      <h3>4. Get the scope in writing</h3>
      <p>
        The quote should list pages, features, rounds of revision, who writes the content and what is not included. This
        is what makes two quotes comparable.
      </p>
      <h3>5. Confirm who owns what</h3>
      <p>
        Your domain, hosting account, website files and advertising accounts should be in your business&apos;s name.
        Settle this before work begins, because it is hard to fix after a disagreement.
      </p>
      <h3>6. Ask what happens after launch</h3>
      <p>Who fixes a broken form? Who updates WordPress and its plugins? What is covered, for how long, and at what cost?</p>
      <h3>7. Talk to the person who will do the work</h3>
      <p>Clear answers before you pay are the best sign of clear answers later.</p>

      <h2>Comparing quotes fairly</h2>
      <p>
        The lowest quote often leaves something out: content, mobile design, testing or support. Put every quote in the
        same table and fill in the blanks before you compare the totals.
      </p>
      <div className="table-wrap" role="region" aria-label="Quote comparison checklist" tabIndex={0}>
        <table>
          <thead><tr><th scope="col">Compare</th><th scope="col">What to confirm</th></tr></thead>
          <tbody>
            <tr><th scope="row">Design</th><td>Custom layout or a ready-made theme? How many revisions?</td></tr>
            <tr><th scope="row">Content</th><td>Who writes the text and supplies the photos?</td></tr>
            <tr><th scope="row">SEO</th><td>Page titles, descriptions, sitemap and redirects from old pages?</td></tr>
            <tr><th scope="row">Running costs</th><td>Domain, hosting, paid plugins and maintenance per year?</td></tr>
            <tr><th scope="row">Handover</th><td>Which logins and files do you receive?</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Warning signs</h2>
      <ul>
        <li>Guaranteed first position on Google, or a guaranteed number of leads.</li>
        <li>Portfolio entries with no link and no explanation.</li>
        <li>Full payment in advance with no written milestones.</li>
        <li>Unwillingness to register the domain in your name.</li>
      </ul>

      <h2>Where Mind2Pixel fits</h2>
      <p>
        We focus on four things: <Link href="/website-development/">website development</Link>,{" "}
        <Link href="/seo-services/">SEO</Link>,{" "}
        <Link href="/social-media-marketing/">social media management and marketing</Link>, and{" "}
        <Link href="/whatsapp-automation/">WhatsApp automation</Link>. If that matches your need, we would be glad to be
        on your shortlist. If you need office networking or hardware support, a specialist will serve you better.
      </p>
      <p>
        <Link href="/contact-us/">Tell us what you want to achieve</Link> and we will share a suitable proposal.
      </p>
    </>
  );
}
