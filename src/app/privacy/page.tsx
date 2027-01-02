import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${site.name} collects and uses your information.`,
  path: "/privacy",
  index: false, // draft: allow indexing once the client approves the wording
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title={
        <>
          <em>Privacy</em> Policy
        </>
      }
    >
      <p>
        This policy explains what {site.name} collects when you use our website or book us, and how
        we use it.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Enquiries:</strong> your name, phone number, email address (optional), event type,
          date, guest count, venue, package of interest and message.
        </li>
        <li>
          <strong>Bookings and payments:</strong> the details of your booking and a record of your
          advance and balance payments. Our website does not take payments or card details.
        </li>
        <li>
          <strong>Messages:</strong> anything you send us by phone, WhatsApp, Instagram or email.
        </li>
        <li>
          <strong>Technical data:</strong> your IP address, used briefly to stop the enquiry form
          being misused. Our hosting provider may also keep server logs.
        </li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To check availability and give you a quote.</li>
        <li>To confirm your booking and arrange setup, access and service.</li>
        <li>To record payments and apply our booking and cancellation terms.</li>
        <li>To protect the website from misuse.</li>
      </ul>
      <p>We do not sell your information, or share it with others for their marketing.</p>

      <h2>Photographs and videos</h2>
      <p>
        We may use photographs and videos of our setup at your event for marketing and promotion. If
        you would rather we did not, please tell us. If you appear in a photograph or video and want
        it removed, contact us.
      </p>

      <h2>Who else handles your information</h2>
      <ul>
        <li>An email delivery service (Resend), which sends your enquiry to us.</li>
        <li>Our website hosting provider.</li>
        <li>
          WhatsApp and Instagram, when you contact us there. Their own privacy policies apply.
        </li>
        <li>Your event venue, only where needed to arrange access or permission.</li>
        <li>Authorities, where the law requires it.</li>
      </ul>
      <p>Some of these providers may process information outside Sri Lanka.</p>

      <h2>Cookies and embedded content</h2>
      <p>
        Our website does not use advertising or analytics cookies. The videos on our gallery page
        are shown from Instagram. Instagram may set cookies and receive information about your visit
        when you open them.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep enquiry and booking details only as long as we need them for your event, our
        business records and any legal duty.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask to see, correct or delete the information we hold about you, or withdraw
        permission for us to contact you. Some records may have to be kept where the law requires
        it.
      </p>

      <h2>Changes and contact</h2>
      <p>
        We will post any changes on this page. Our <a href="/terms">terms and conditions</a> cover
        bookings. Questions and requests can be sent to{" "}
        {site.showEmail && (
          <>
            <a href={`mailto:${site.email}`}>{site.email}</a> or{" "}
          </>
        )}
        {site.phones[0]}.
      </p>
    </LegalPage>
  );
}
