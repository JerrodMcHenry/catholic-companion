import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "Privacy" };

// F5C: the privacy notice, linked from the footer. Every statement describes verified behavior of this static site
// (docs/privacy-notice-draft.md, docs/deployment-runbook.md). Keep it in step with the code and the Cloudflare setup.

const h2 = "type-h2 mt-10 text-ink";
const list = "mt-3 list-disc space-y-2 pl-6 leading-relaxed text-ink";
const link = "underline decoration-line underline-offset-4 hover:decoration-accent";

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="type-h1 text-ink">Privacy</h1>
      <p className="mt-3 leading-relaxed text-ink-soft">Last updated 1 December 2026.</p>

      <p className="mt-6 leading-relaxed text-ink">
        Catholic Companion is a free, non-commercial website. It has no user accounts, advertising, analytics or tracking,
        and the website itself sets no cookies. It runs entirely in your browser: there is no Catholic Companion server or
        database that could receive what you do here, and we keep no analytics or application logs of our own. The
        companies that deliver the site and its maps do process some information and may keep their own records, as
        explained below.
      </p>

      <h2 className={h2}>What stays on your device</h2>
      <ul className={list}>
        <li>
          <strong>Saved items.</strong> When you save a topic, lesson or resource, it is stored only in your browser on this
          device (local storage). It is never sent to us or anyone else. Clearing this site&rsquo;s data in your browser
          removes it.
        </li>
        <li>
          <strong>Searches.</strong> What you type in Search is matched inside your browser. It is not sent anywhere, not
          added to the page address or your browser history, and not stored. Reloading or returning to the search page
          therefore starts a new, empty search. One exception: if you open an older link that already contains search
          words in its address (ending in <code>?q=</code>), that address reaches our web host like any other page
          request, and may be kept in your browser history, before the page removes the words from the address bar.
        </li>
        <li>
          <strong>Examination of Conscience.</strong> Nothing you read or select on that page is stored or sent.
        </li>
        <li>
          <strong>The OCIA Companion.</strong> The background you choose there (for example, whether you have been baptized) only
          changes what the page shows: it is not stored, sent or added to the page address. The milestone you select appears in the
          page address (for example <code>#period-catechumenate</code>), like any link within a page, so that it can be shared.
        </li>
        <li>
          <strong>Today&rsquo;s date.</strong> Daily content follows your device&rsquo;s date; nothing about it is stored or
          sent.
        </li>
      </ul>

      <h2 className={h2}>Find a Parish</h2>
      <ul className={list}>
        <li>
          <strong>Your exact position stays on your device.</strong> Your location is requested only when you press
          &ldquo;Use my current location&rdquo;, and your browser asks your permission first. Your precise coordinates are
          used on your device to sort churches by distance. They are not stored, and they are never sent to us or anyone
          else.
        </li>
        <li>
          <strong>Your general area can be inferred.</strong> Two kinds of request reveal roughly where you are, though not
          your exact position:
          <ul className="mt-2 list-[circle] space-y-2 pl-6">
            <li>
              To list nearby churches, your browser downloads church information from this site in squares about 55 km
              (35 miles) across. Our web host therefore receives requests that show which squares you looked at.
            </li>
            <li>
              The map images come directly from <Ext href="https://openfreemap.org/privacy/">OpenFreeMap</Ext> (Hyperknot
              Software Kft.). Because the map is centred on your area and the nearest churches, the map images your
              browser requests show the area on screen, which can be as small as a few kilometres across. OpenFreeMap
              also receives your IP address. Its policy says its access logs do not contain IP addresses; see its policy
              for its error logs and security logging.
            </li>
          </ul>
        </li>
        <li>
          Directions open in the maps service you choose, with only the church&rsquo;s location. That service may then use
          your location under its own privacy policy.
        </li>
        <li>
          Church locations come from OpenStreetMap (© <Ext href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</Ext>, ODbL).
        </li>
      </ul>

      <h2 className={h2}>Our web host: Cloudflare</h2>
      <ul className={list}>
        <li>
          The site is delivered by <strong>Cloudflare, Inc.</strong> (Cloudflare Pages). Like any web host, Cloudflare
          processes the technical information that comes with each request for a page or file, such as your IP address, the
          address requested, your browser type and the time, to deliver and protect the site. This is governed by{" "}
          <Ext href="https://www.cloudflare.com/privacypolicy/">Cloudflare&rsquo;s privacy policy</Ext>.
        </li>
        <li>
          Catholic Companion has not set up any visitor analytics or application logs of its own, so we do not keep a
          record of the pages you visit. Cloudflare may keep its own records of requests, for example to operate and
          secure its network, under its own policy.
        </li>
      </ul>

      <h2 className={h2}>Signing in to this preview</h2>
      <p className="mt-3 leading-relaxed text-ink">
        This evaluation version is open only to invited people. Entry is controlled by <strong>Cloudflare Access</strong>,
        not by Catholic Companion.
      </p>
      <ul className={list}>
        <li>
          You sign in with your email address; Cloudflare emails you a one-time code. Your address is on the invitation list
          only because we added it; it is not stored in the website or published anywhere.
        </li>
        <li>
          After you sign in, Cloudflare sets a cookie named <code>CF_Authorization</code> for this site. It lasts for the
          preview&rsquo;s session length, currently up to 24 hours, after which you are asked to sign in again.
        </li>
        <li>
          Cloudflare also keeps a separate sign-in session on its own sign-in address (on <code>cloudflareaccess.com</code>),
          with its own cookie and length. That session is what lets you open the preview&rsquo;s other addresses without a
          new code. Your access can also end sooner: when your session expires, when it is revoked, or when your address is
          removed from the list.
        </li>
        <li>
          These cookies are needed for the protected site to work and are not used for advertising or tracking.
        </li>
        <li>
          Cloudflare records sign-in events, such as your email address, the time and your IP address, and we can see these
          records in Cloudflare&rsquo;s dashboard. We use your address only to give you access and to contact you about
          the review.
        </li>
        <li>
          To stop your access and have your address removed from the list, contact the person who invited you.
        </li>
      </ul>

      <h2 className={h2}>Links to other websites</h2>
      <p className="mt-3 leading-relaxed text-ink">
        Scripture, Church documents, videos, recordings, parish websites and other resources open on their own websites.
        When you follow a link, that website receives your IP address and other technical information, as with any visit.
        Our links are set up so that almost all of them tell the other website nothing about where you came from; the
        rest reveal at most our site&rsquo;s address, never the page you were reading or anything you searched. Once you
        are on another website, it may collect information about you independently, under its own privacy policy, which
        we do not control.
      </p>

      <h2 className={h2}>Good to know</h2>
      <ul className={list}>
        <li>Anyone who uses your device can see your Saved items and the pages you have visited, as with any website.</li>
        <li>Your browser, device and network provider may keep their own records of the websites you visit.</li>
        <li>Catholic Companion does not ask anyone, including children, for personal information.</li>
      </ul>
    </div>
  );
}
