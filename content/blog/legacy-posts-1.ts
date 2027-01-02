import type { BlogPost } from '@/lib/blog';
import { AUTHOR_SHIVAY, AUTHOR_KUSHANKUR } from './authors';

/**
 * Legacy posts migrated from Supabase into repo-local content (batch 1 of 3).
 * Rewritten in January 2027: original slugs, publish dates, covers, categories,
 * tags and authors kept; copy brought in line with house rules (real prices from
 * lib/pricing.ts, no invented statistics or client claims, visible FAQs mirrored
 * in `faqs` for FAQPage JSON-LD, five or more internal links per post).
 */

/* ------------------------------------------------------------------ Post 1 */

const kolkataWebsiteContent = `
<p>If you run a shop, clinic, salon, consultancy or service business in Kolkata, a website is no longer optional. Most customers now check a business on their phone before they call or visit, and if they cannot find a clear website they usually move on to a competitor who has one. A simple five- or six-page site that explains what you do, shows real proof and makes it easy to call or message you is the most useful marketing asset a local business can own in 2026.</p>

<h2>Why do Kolkata customers expect a website in 2026?</h2>

<p>Word of mouth still matters in Kolkata, but the first step of a referral now happens online. Someone looking for an interior designer, dentist, tutor, chartered accountant or boutique searches on Google, checks the map results and opens two or three websites before making a shortlist. Without a site you depend on a <a href="/blog/google-my-business-optimization-rank-1-google-maps">Google Business Profile</a>, a social page that visitors may not see without logging in, or directory listings you do not control.</p>

<p>A website lets you tell your story in your own words. It answers the questions customers actually ask: what you do, where you work, what it costs roughly, how long a job takes, and how to reach you. It also gives search engines something to rank beyond a single map pin, which is why <a href="/blog/seo-small-businesses-simple-guide">local SEO</a> almost always starts with a proper website.</p>

<h2>What can a website do that a social media page cannot?</h2>

<p>Facebook and Instagram are useful for showing work and staying visible, but they are rented space. A website is the one asset you own outright.</p>

<ul>
<li><strong>Own your address.</strong> Your own domain name, your rules. No algorithm decides how many of your followers see the page.</li>
<li><strong>Show up in Google Search as well as Maps.</strong> Separate service pages give Google a clear reason to list you for things like “interior designer in Behala” or “dental clinic near Salt Lake”.</li>
<li><strong>Pre-qualify enquiries.</strong> Services, process and FAQs answer routine questions before the first call, so the enquiries you get are more serious.</li>
<li><strong>Build trust quickly.</strong> Real photos, genuine <a href="/blog/how-to-get-more-google-reviews-business-ethically">Google reviews</a> and clear contact details help a stranger decide to call you.</li>
<li><strong>Support paid ads.</strong> Send Google or Meta ads to a <a href="/blog/landing-page-design-7-elements-convert-visitors-customers">focused landing page</a> instead of your homepage or a bare WhatsApp number.</li>
<li><strong>Measure what works.</strong> With analytics and Search Console you can see which pages and channels bring enquiries.</li>
</ul>

<h2>How much does a business website cost in Kolkata?</h2>

<p>Local quotes range from a few thousand rupees for a template to several lakhs for a large store, so the range alone does not tell you much. For clarity, these are our own published starting prices. Every project is quoted at a fixed price before work starts, so the number in your proposal is the number you pay.</p>

<table>
<thead><tr><th>Service</th><th>From (INR)</th><th>Typical timeline</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Brand identity</td><td>₹60,000</td><td>3–4 weeks</td><td>New or refreshed logo, colours, type and guidelines</td></tr>
<tr><td>Custom website</td><td>₹90,000</td><td>4–6 weeks</td><td>Service businesses, clinics, showrooms, consultants</td></tr>
<tr><td>Shopify / e-commerce store</td><td>₹1,20,000</td><td>5–8 weeks</td><td>Shops selling products online</td></tr>
<tr><td>Design &amp; development partner</td><td>₹35,000 per month</td><td>Ongoing, 30 days’ notice</td><td>Brands that need regular design and web changes</td></tr>
</tbody>
</table>

<p>Payment is 50% at kick-off and 50% at launch, and Indian invoices include 18% GST. Before you compare quotes, check what is included. A low quote often leaves out copywriting, photo editing, SEO setup, mobile speed work, analytics and support after launch, which is where much of the value sits. Our <a href="/blog/business-website-cost-india-2026">guide to business website costs in India</a> breaks the bands down in detail, and the <a href="/services">services and pricing page</a> lists current starting prices.</p>

<h2>What should a local business website include?</h2>

<p>You do not need a complicated site. You need the basics done properly, written for how your customers speak:</p>

<ul>
<li><strong>Homepage</strong> with a clear headline about what you do, who you serve and where you are.</li>
<li><strong>Service pages</strong> or sections for each main service, with honest details and a clear next step.</li>
<li><strong>About page</strong> with your story, team photos and experience.</li>
<li><strong>Contact page</strong> with phone, WhatsApp, address, map and an enquiry form that actually reaches you.</li>
<li><strong>Proof</strong> in the form of real project photos and Google reviews, with permission.</li>
<li><strong>Technical basics:</strong> fast mobile pages, unique page titles and descriptions, LocalBusiness structured data and analytics.</li>
</ul>

<p>Skip the heavy animations and the e-commerce features unless you sell products. A fast, clear site beats a fancy one that <a href="/blog/website-speed-optimization-slow-website-losing-customers">loads slowly</a> on a phone.</p>

<h2>Do you only work with businesses in Kolkata?</h2>

<p>FormiqStudio is based in Durgapur, West Bengal, and works with businesses across Kolkata, Durgapur, Asansol and the rest of India, as well as clients in the UK, Europe, Australia and the UAE. Most projects run over calls, WhatsApp and email with shared previews for feedback, and we are happy to visit Kolkata businesses in person for kick-off meetings. If you are outside the city, our <a href="/web-design-durgapur">Durgapur web design page</a> and <a href="/web">web development services</a> explain how the studio works.</p>

<h2>How do you get started?</h2>

<ol>
<li><strong>Write down your services and top questions.</strong> Five to ten common questions from customers make excellent page sections and FAQs.</li>
<li><strong>Gather your logo and photos.</strong> Real photos of your shop, team and work make the biggest difference to trust.</li>
<li><strong>Decide what an enquiry should look like.</strong> A phone call, WhatsApp message or form? Put that route on every page.</li>
<li><strong>Book a free 30-minute call.</strong> We discuss goals, pages, features and budget, then send a fixed proposal with scope, price and dates.</li>
<li><strong>We build, test and launch.</strong> You get a walkthrough, analytics set up and 30 days of post-launch support.</li>
</ol>

<p>For more on the wider picture, read <a href="/marketing">our marketing and SEO services</a> and <a href="/blog/google-ads-vs-facebook-ads-which-better-business">Google Ads vs Facebook Ads</a> before you spend on advertising. Google also publishes its own guidance on <a href="https://support.google.com/business/answer/7091" target="_blank" rel="noopener noreferrer">improving local ranking</a> and a <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer">SEO starter guide</a>, both worth a read.</p>

<h2>Frequently asked questions about local business websites</h2>

<h3>Do I really need a website if I already have a Google Business Profile?</h3>
<p>A profile helps you appear on Google Maps, but a website gives you space to explain services, show work and guide pricing, and it supports your map ranking. Most buyers want a site before they call. Treat the two as a pair: the profile handles local searches, and the website handles detail and trust.</p>

<h3>How much does a website cost for a small business in Kolkata?</h3>
<p>FormiqStudio websites start at ₹90,000, Shopify stores at ₹1,20,000 and brand identity at ₹60,000, before GST. Payment is 50% at kick-off and 50% at launch, and you receive a fixed quote after a free 30-minute call, so scope and cost are agreed before work begins.</p>

<h3>How long does it take to launch a website?</h3>
<p>A custom website usually takes four to six weeks, Shopify stores five to eight weeks and brand identity three to four weeks. The biggest variable is how quickly content, photos and feedback come back. Dates are agreed in your proposal before any payment is made.</p>

<h3>Can I start with just one or two pages?</h3>
<p>A useful business site needs at least a home page, service details and a clear way to contact you. If budget is tight, start with a tight five-page site written well, then add pages once you see which services customers ask about most.</p>

<h3>Will a website bring customers from Google?</h3>
<p>A website alone does not guarantee leads. It works when paired with a complete Google Business Profile, genuine reviews and pages written around what people actually search for. Our <a href="/blog/seo-small-businesses-simple-guide">plain-English SEO guide</a> explains the order to do things in.</p>

<h3>Do you work with businesses outside Kolkata?</h3>
<p>Yes. The studio is based in Durgapur, West Bengal, and works with businesses across West Bengal and the rest of India, plus clients in the UK, Europe, Australia and the UAE. Calls, WhatsApp and shared previews keep remote projects simple.</p>

<p>If you would like a clear view of what your business needs, <a href="/contact">book a free 30-minute call</a> or send us your current website for a straight answer on whether it is worth fixing or replacing.</p>
`;

const kolkataWebsiteFaqs = [
  {
    question: 'Do I really need a website if I already have a Google Business Profile?',
    answer:
      'A profile helps you appear on Google Maps, but a website gives you space to explain services, show work and guide pricing, and it supports your map ranking. Most buyers want a site before they call. Treat the two as a pair: the profile handles local searches, and the website handles detail and trust.',
  },
  {
    question: 'How much does a website cost for a small business in Kolkata?',
    answer:
      'FormiqStudio websites start at ₹90,000, Shopify stores at ₹1,20,000 and brand identity at ₹60,000, before GST. Payment is 50% at kick-off and 50% at launch, and you receive a fixed quote after a free 30-minute call, so scope and cost are agreed before work begins.',
  },
  {
    question: 'How long does it take to launch a website?',
    answer:
      'A custom website usually takes four to six weeks, Shopify stores five to eight weeks and brand identity three to four weeks. The biggest variable is how quickly content, photos and feedback come back. Dates are agreed in your proposal before any payment is made.',
  },
  {
    question: 'Can I start with just one or two pages?',
    answer:
      'A useful business site needs at least a home page, service details and a clear way to contact you. If budget is tight, start with a tight five-page site written well, then add pages once you see which services customers ask about most.',
  },
  {
    question: 'Will a website bring customers from Google?',
    answer:
      'A website alone does not guarantee leads. It works when paired with a complete Google Business Profile, genuine reviews and pages written around what people actually search for. Our plain-English SEO guide explains the order to do things in.',
  },
  {
    question: 'Do you work with businesses outside Kolkata?',
    answer:
      'Yes. The studio is based in Durgapur, West Bengal, and works with businesses across West Bengal and the rest of India, plus clients in the UK, Europe, Australia and the UAE. Calls, WhatsApp and shared previews keep remote projects simple.',
  },
];

/* ------------------------------------------------------------------ Post 2 */

const facebookAdsContent = `
<p>Facebook and Instagram ads, run through Meta Ads Manager, work for local businesses when you pay for a specific action, target a tight area and give people a clear next step such as a WhatsApp message, a call or a form. Boosting posts is not the same thing. Start with a small daily budget, one clear offer and three or four creatives, then judge results on cost per genuine enquiry after at least a week.</p>

<h2>What is the difference between boosting a post and running ads?</h2>

<p>Boosting is the “Boost post” button under a Facebook or Instagram post. It is easy, but you get few controls: limited objectives, basic targeting and little optimisation. Ads Manager gives you the full set of tools, including campaign objectives, detailed audiences, placements, pixel and conversion tracking, and proper reporting.</p>

<p>For a local business spending money every month, Ads Manager is worth the small learning curve. Use boosts only for occasional announcements where reach is the only goal. For enquiries, leads or sales, build campaigns in Ads Manager.</p>

<h2>What do you need before you run your first ad?</h2>

<ul>
<li><strong>A complete business Page.</strong> A clear logo, cover photo, address, phone number, hours and website link, plus a handful of recent posts so visitors see a real business.</li>
<li><strong>A Meta Business portfolio.</strong> This keeps the Page, ad account and pixel in one place and lets you add team members safely.</li>
<li><strong>A destination.</strong> A fast <a href="/blog/landing-page-design-7-elements-convert-visitors-customers">landing page</a> built for one action, or a clearly staffed WhatsApp number. A slow homepage wastes clicks.</li>
<li><strong>Tracking.</strong> Install the Meta pixel on your site, set up conversion events for leads, and connect Google Analytics so you can compare ad enquiries with real sales.</li>
<li><strong>A clear follow-up process.</strong> An ad that produces ten messages nobody answers is a waste of money.</li>
</ul>

<h2>How do you choose the right audience for a local business?</h2>

<p>Keep it simple: the tighter the service area, the tighter the audience. A salon in Salt Lake should not pay to reach the whole of West Bengal.</p>

<ul>
<li><strong>Location:</strong> your city or neighbourhood plus a radius that reflects how far customers realistically travel. For home services, 10–25 km is a sensible starting point.</li>
<li><strong>Age:</strong> the age band that actually buys from you, not every adult on Facebook.</li>
<li><strong>Interests:</strong> useful as a hint, not a cage. Meta’s targeting has become broader, so let the algorithm test within a sensible location and age range.</li>
<li><strong>Exclusions:</strong> exclude people who already enquired or bought when you are running lead ads, so you do not pay for the same lead twice.</li>
</ul>

<p>Start with one broad, well-defined local audience. Create two or three ad variations inside it rather than ten narrow interest groups, which spread your budget too thin.</p>

<h2>What ad creative works for local services?</h2>

<p>Creative is what stops the scroll. Real photos and short videos beat polished stock imagery almost every time.</p>

<ul>
<li><strong>Before-and-after posts</strong> for interior work, salons, repairs, gyms and clinics, always with the customer’s permission.</li>
<li><strong>Short phone videos</strong> of 15–30 seconds showing work in progress, a finished project or a staff member explaining one service.</li>
<li><strong>One clear offer.</strong> “Free site visit within Kolkata” or “Book a consultation this week” gives people a reason to act.</li>
<li><strong>Plain text on the image.</strong> Most people watch with sound off, so captions and on-screen text matter.</li>
<li><strong>A specific call to action.</strong> “Message us on WhatsApp”, “Call now” or “Book online” and make sure the button matches the destination.</li>
</ul>

<h2>How should you set a budget you can judge?</h2>

<p>Pick a daily budget you can comfortably spend for at least two weeks. Running three or four creatives in one campaign lets Meta find the strongest one. Leave the campaign alone for about seven days while it exits the learning phase, and avoid editing budgets or audiences every morning.</p>

<p>If you want a simple starting structure, run one campaign with one lead objective, one location-based audience and three creatives. Judge each creative on cost per qualified enquiry, not on likes or reach.</p>

<h2>Which numbers actually matter?</h2>

<p>Open Ads Manager and ignore most of the vanity metrics. Focus on:</p>

<ul>
<li><strong>Cost per lead or conversation.</strong> How much you pay for a WhatsApp message, call or form that has a real chance of becoming a customer.</li>
<li><strong>Click-through rate.</strong> Very low CTR usually means the creative or offer is not landing, or the audience is tired of seeing it.</li>
<li><strong>Frequency.</strong> High frequency with rising costs means you need fresh creative or a wider audience.</li>
<li><strong>Lead quality.</strong> Ask your team whether the people messaging are actually in your service area and can afford your work.</li>
</ul>

<p>Numbers vary by industry, city and season, so compare against your own past weeks rather than chasing generic benchmarks. The metric that matters is whether the ad brings in more work than it costs.</p>

<h2>What mistakes waste the most money?</h2>

<ul>
<li>Boosting posts when you want leads, then wondering why nobody tracked anything.</li>
<li>Targeting all of India for a service offered in one neighbourhood.</li>
<li>Using stock photos of models instead of your real work and team.</li>
<li>Sending clicks to a slow homepage with ten distractions instead of one clear page.</li>
<li>Quitting after two or three days, before the algorithm has gathered any data.</li>
<li>Not answering messages quickly, or letting leads sit in a WhatsApp inbox with no follow-up.</li>
</ul>

<h2>When should you add Google Ads?</h2>

<p>Meta ads create interest by putting your business in front of people who were not searching. Google Ads capture people who are already searching for your service. For most local businesses the two work best together: Meta for visibility and offers, Google for high-intent searches. Our <a href="/blog/google-ads-vs-facebook-ads-which-better-business">Google Ads vs Facebook Ads comparison</a> explains how to split a small budget, and our <a href="/blog/whatsapp-marketing-local-businesses-guide-2026">WhatsApp marketing guide</a> covers what to do when the messages start arriving.</p>

<p>We set up and manage Meta and Google campaigns as part of our <a href="/marketing">marketing services</a>. If you want a second opinion on an account that is already running, <a href="/contact">book a free 30-minute call</a> and we will go through it with you. Official setup guidance is available from the <a href="https://www.facebook.com/business/help" target="_blank" rel="noopener noreferrer">Meta Business Help Center</a>.</p>

<h2>Frequently asked questions about Facebook ads for local businesses</h2>

<h3>How much do I need to spend on Facebook ads?</h3>
<p>Start with a daily budget you can sustain for two weeks, then scale only when cost per qualified enquiry is acceptable. A very small budget spread across too many creatives teaches you nothing. One campaign, one local audience and three creatives is enough to start.</p>

<h3>How long before I can judge if ads are working?</h3>
<p>Give a new campaign about seven days to exit the learning phase before making big changes. Make one change at a time after that. Judging after two or three days usually means reacting to noise rather than data.</p>

<h3>Do I need a website to run Facebook ads?</h3>
<p>You can run click-to-WhatsApp ads without a website, and they work well for simple enquiries. A fast landing page usually gives you better tracking, lower cost per lead over time and a clearer story, especially for higher-value services.</p>

<h3>Why is my cost per lead higher than expected?</h3>
<p>Usual causes are a weak offer, creative that does not look local, a slow or confusing destination page, no tracking, or leads that nobody follows up. Fix the offer and the follow-up first before blaming the platform.</p>

<h3>Should I send ads to WhatsApp or to a website form?</h3>
<p>Both can work. WhatsApp suits quick questions and local services where customers want to chat. A form suits higher-value services where you need details upfront. Test one for two weeks, then compare how many enquiries turn into paying work.</p>

<h3>Can I run ads myself without an agency?</h3>
<p>Yes, if you are willing to learn Ads Manager and check the account every few days. Many owners start alone to learn the basics, then bring in help once budget grows. Just keep the ad account in your own business portfolio.</p>
`;

const facebookAdsFaqs = [
  {
    question: 'How much do I need to spend on Facebook ads?',
    answer:
      'Start with a daily budget you can sustain for two weeks, then scale only when cost per qualified enquiry is acceptable. A very small budget spread across too many creatives teaches you nothing. One campaign, one local audience and three creatives is enough to start.',
  },
  {
    question: 'How long before I can judge if ads are working?',
    answer:
      'Give a new campaign about seven days to exit the learning phase before making big changes. Make one change at a time after that. Judging after two or three days usually means reacting to noise rather than data.',
  },
  {
    question: 'Do I need a website to run Facebook ads?',
    answer:
      'You can run click-to-WhatsApp ads without a website, and they work well for simple enquiries. A fast landing page usually gives you better tracking, lower cost per lead over time and a clearer story, especially for higher-value services.',
  },
  {
    question: 'Why is my cost per lead higher than expected?',
    answer:
      'Usual causes are a weak offer, creative that does not look local, a slow or confusing destination page, no tracking, or leads that nobody follows up. Fix the offer and the follow-up first before blaming the platform.',
  },
  {
    question: 'Should I send ads to WhatsApp or to a website form?',
    answer:
      'Both can work. WhatsApp suits quick questions and local services where customers want to chat. A form suits higher-value services where you need details upfront. Test one for two weeks, then compare how many enquiries turn into paying work.',
  },
  {
    question: 'Can I run ads myself without an agency?',
    answer:
      'Yes, if you are willing to learn Ads Manager and check the account every few days. Many owners start alone to learn the basics, then bring in help once budget grows. Just keep the ad account in your own business portfolio.',
  },
];

/* ------------------------------------------------------------------ Post 3 */

const gmbContent = `
<p>A complete, verified Google Business Profile, formerly called Google My Business, is what gets a local business found in Google Maps and the local results. Start by claiming and verifying your listing, fill in every relevant field accurately, add real photos every week and ask every happy customer for an honest review. There is no trick that beats doing these four things consistently.</p>

<h2>What is Google Business Profile and why does it matter?</h2>

<p>Google Business Profile is the free listing that shows your business on Google Maps and in the local pack, the block of map results that appears when someone searches for a nearby service. It is usually the first thing a customer sees when they search “near me”, and it is often the only thing they need before calling or visiting.</p>

<p>Your profile and your website support each other. A complete profile sends people to a site that turns them into enquiries, and a clear website with consistent details strengthens your profile in return. If you are still deciding whether you need a site at all, read <a href="/blog/why-every-local-business-kolkata-needs-website-2026">why every local business needs a website</a> and our <a href="/blog/seo-small-businesses-simple-guide">plain-English local SEO guide</a>.</p>

<h2>How do you claim and verify your profile?</h2>

<ol>
<li>Go to business.google.com and sign in with a Google account your business owns, not a personal account you might lose access to.</li>
<li>Search for your business. If a listing already exists, claim it. If not, create one with your exact business name.</li>
<li>Enter your address or service area. If customers come to you, use the real address. If you travel to them, set a service area instead and keep the address hidden.</li>
<li>Complete the verification steps Google offers for your business type, which may include a code by postcard, phone, email or video.</li>
<li>Once verified, review every detail against your website and other listings so the name, address and phone number match exactly.</li>
</ol>

<p>Do not use a virtual office or a friend’s address. Google compares listings and removes profiles that misrepresent their location, and losing a verified listing can take weeks to recover.</p>

<h2>Which profile fields matter most?</h2>

<table>
<thead><tr><th>Field</th><th>What to do</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>Business name</td><td>Your real, everyday name, with no added keywords</td><td>Keyword stuffing breaks Google’s rules and can get the listing suspended</td></tr>
<tr><td>Primary category</td><td>Pick the most specific category that describes your main service</td><td>Category is one of the strongest signals for which searches you appear in</td></tr>
<tr><td>Additional categories</td><td>Add only for services you genuinely offer</td><td>Helps you show up for related searches without confusing Google</td></tr>
<tr><td>Address and service area</td><td>Match your website and other directories exactly</td><td>Consistency across the web confirms the business is real and where it operates</td></tr>
<tr><td>Phone and website</td><td>A local number you answer, and the most relevant page of your site</td><td>Customers act on the spot, and a working link turns searchers into visitors</td></tr>
<tr><td>Hours</td><td>Regular hours plus holiday exceptions</td><td>Wrong hours cause frustration and negative reviews</td></tr>
<tr><td>Description and services</td><td>Plain sentences about what you do and where, plus a list of services</td><td>Gives customers and Google a clear picture of your offer</td></tr>
<tr><td>Attributes</td><td>Flat only what is true, such as wheelchair access or online appointments</td><td>Small details often decide between two nearby options</td></tr>
</tbody>
</table>

<h2>How many photos should you add?</h2>

<p>Photos are one of the first things people look at, and Google shows them prominently on your profile. Add real photos rather than stock images, and add a few every week so the profile looks active.</p>

<ul>
<li><strong>Exterior:</strong> a clear shot of the front of your shop or office, including signage, so people recognise it from the street.</li>
<li><strong>Interior:</strong> the space customers walk into, clean and well lit.</li>
<li><strong>Team:</strong> the people customers will meet.</li>
<li><strong>Work:</strong> finished projects, products, dishes or treatment rooms.</li>
<li><strong>Short videos:</strong> a walk through the premises or a glimpse of how you work.</li>
</ul>

<h2>How do reviews affect your ranking?</h2>

<p>Reviews are one of the few ranking signals you can influence directly, and they are certainly the one customers read before choosing. A steady flow of recent, specific, genuine reviews helps your profile stand out in a crowded map result.</p>

<p>Ask every satisfied customer at the right moment, make leaving a review a thirty-second job with a direct link or a QR code, and reply to every review, positive or negative. Never buy reviews, offer discounts in exchange for them, or ask only for five stars. Our guide to <a href="/blog/how-to-get-more-google-reviews-business-ethically">getting more Google reviews ethically</a> covers wording and systems you can copy.</p>

<h2>Do posts and the Q&amp;A section matter?</h2>

<p>They are not the biggest ranking factors, but they add useful detail and keep your profile active.</p>

<ul>
<li><strong>Posts:</strong> publish a short update every week or two about an offer, a new service, a project or a local event. Include a photo and a clear button such as “Call now” or “Book”.</li>
<li><strong>Q&amp;A:</strong> add the questions customers actually ask and answer them yourself. Afterwards, answer real questions from the public promptly and politely, and watch for anyone posting misleading answers.</li>
</ul>

<h2>How long does it take to see movement?</h2>

<p>Google does not publish a fixed timeline, and anyone promising a number one position is guessing. Changes such as categories and hours can take effect within days. Rankings for competitive terms usually move gradually over weeks and months as you collect fresh reviews, photos and website improvements.</p>

<p>Ignore ranking guarantees. Instead, check your profile’s performance panel once a month for calls, direction requests and website clicks, and compare it with enquiries you actually receive. That tells you whether the profile is doing its job.</p>

<h2>Which mistakes hurt local businesses most?</h2>

<ul>
<li>Adding keywords to the business name instead of using the real name.</li>
<li>Different addresses and phone numbers on the website, profile and directories.</li>
<li>Ignoring negative reviews or replying defensively.</li>
<li>Forgetting to update hours around holidays or closures.</li>
<li>Using stock photos that do not show the actual premises or team.</li>
<li>Creating more than one listing for the same location, which splits reviews and confuses Google.</li>
</ul>

<p>We help local businesses tidy up their Google Business Profile and the website behind it as part of our <a href="/marketing">marketing services</a>. If your listing needs a second pair of eyes, <a href="/contact">book a free 30-minute call</a>. For the official guidance, read <a href="https://support.google.com/business/answer/7091" target="_blank" rel="noopener noreferrer">Google’s tips for improving local ranking</a> and these <a href="https://support.google.com/business/answer/3038177" target="_blank" rel="noopener noreferrer">guidelines for representing your business on Google</a>.</p>

<h2>Frequently asked questions about Google Business Profile</h2>

<h3>Is Google My Business still called Google My Business?</h3>
<p>No. Google renamed it Google Business Profile, and the management tool is now called Google Business Profile Manager. The features are the same, but most help articles now use the new name. Many business owners still search for Google My Business.</p>

<h3>Does a Google Business Profile improve Google Maps ranking?</h3>
<p>Yes, profile completeness, accuracy, categories, reviews, photos and website quality all play a part in local ranking. No one can guarantee a specific position, because competitors and distance also affect results. Consistent work over weeks and months is what moves the listing.</p>

<h3>Do I need a website if I have a Google Business Profile?</h3>
<p>You will get more from the profile with a website. A site lets you answer detailed questions, show your work and support the profile with matching business details. Without one, customers who want more information often choose a competitor instead.</p>

<h3>Can I add keywords to my business name on Google?</h3>
<p>No. Your name should be the name customers know you by. Adding extra keywords can look like a ranking shortcut, but it breaks Google’s guidelines and can lead to a suspended profile or edited name. Use your categories, services and description for keywords instead.</p>

<h3>How many reviews should a local business have?</h3>
<p>There is no magic number. Fresh, steady reviews matter more than a sudden burst, and a few detailed reviews from real customers usually beat dozens of generic ones. Ask every happy customer and reply to each review.</p>

<h3>Why is my business not showing on Google Maps?</h3>
<p>Common reasons are incomplete verification, the wrong category, an address that does not match other listings, or simply being new with few reviews. Check the profile for missing fields, confirm verification, and give Google a few weeks to pick up changes.</p>
`;

const gmbFaqs = [
  {
    question: 'Is Google My Business still called Google My Business?',
    answer:
      'No. Google renamed it Google Business Profile, and the management tool is now called Google Business Profile Manager. The features are the same, but most help articles now use the new name. Many business owners still search for Google My Business.',
  },
  {
    question: 'Does a Google Business Profile improve Google Maps ranking?',
    answer:
      'Yes, profile completeness, accuracy, categories, reviews, photos and website quality all play a part in local ranking. No one can guarantee a specific position, because competitors and distance also affect results. Consistent work over weeks and months is what moves the listing.',
  },
  {
    question: 'Do I need a website if I have a Google Business Profile?',
    answer:
      'You will get more from the profile with a website. A site lets you answer detailed questions, show your work and support the profile with matching business details. Without one, customers who want more information often choose a competitor instead.',
  },
  {
    question: 'Can I add keywords to my business name on Google?',
    answer:
      'No. Your name should be the name customers know you by. Adding extra keywords can look like a ranking shortcut, but it breaks Google’s guidelines and can lead to a suspended profile or edited name. Use your categories, services and description for keywords instead.',
  },
  {
    question: 'How many reviews should a local business have?',
    answer:
      'There is no magic number. Fresh, steady reviews matter more than a sudden burst, and a few detailed reviews from real customers usually beat dozens of generic ones. Ask every happy customer and reply to each review.',
  },
  {
    question: 'Why is my business not showing on Google Maps?',
    answer:
      'Common reasons are incomplete verification, the wrong category, an address that does not match other listings, or simply being new with few reviews. Check the profile for missing fields, confirm verification, and give Google a few weeks to pick up changes.',
  },
];

/* ------------------------------------------------------------------ Post 4 */

const websiteCostIndiaContent = `
<p>In India, a custom business website from a professional studio starts at around ₹90,000 before GST in 2026. Template and DIY builds cost far less, while larger e-commerce stores and custom web applications cost more. What moves the quote is strategy, copy, design, build quality, search setup and integrations, not just the number of pages.</p>

<h2>What does a business website cost in India in 2026?</h2>

<p>Quotes for the same five-page website can range from a few thousand rupees to several lakhs. The bands below are indicative, based on the range of quotes business owners bring to us and on what the work actually involves. They exclude GST, domain and hosting unless stated.</p>

<table>
<thead><tr><th>Type of project</th><th>Indicative range (INR)</th><th>Typical timeline</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>DIY or template build</td><td>Low few thousands to about ₹30,000</td><td>Days to a few weeks</td><td>Testing an idea, very simple presence</td></tr>
<tr><td>Freelancer custom build</td><td>₹25,000–₹1,00,000</td><td>2–6 weeks</td><td>Small sites with a defined scope</td></tr>
<tr><td>Studio custom website</td><td>₹90,000–₹3,00,000+</td><td>4–8 weeks</td><td>Businesses that need design, copy and search setup done properly</td></tr>
<tr><td>E-commerce store</td><td>₹1,20,000–₹5,00,000+</td><td>5–10 weeks</td><td>Brands selling physical or digital products</td></tr>
<tr><td>Custom web application</td><td>₹2,00,000+</td><td>8 weeks and up</td><td>Booking systems, portals, dashboards, SaaS products</td></tr>
</tbody>
</table>

<p>Treat the ranges as a map, not a promise. A template site at the low end is a different product from a custom build: one is a pre-made theme with your logo and text, the other is designed around your services, customers and search terms.</p>

<h2>What do our websites cost, and what is included?</h2>

<p>FormiqStudio publishes its starting prices openly, with the same scope in every currency. For Indian clients the figures below apply before GST.</p>

<table>
<thead><tr><th>Service</th><th>From (INR)</th><th>Timeline</th><th>What you get</th></tr></thead>
<tbody>
<tr><td>Brand identity</td><td>₹60,000</td><td>3–4 weeks</td><td>Logo and wordmark, colour and type system, brand guidelines, social and packaging starter kit</td></tr>
<tr><td>Custom website</td><td>₹90,000</td><td>4–6 weeks</td><td>Strategy and sitemap, custom design without templates, Next.js or Webflow build, CMS, SEO setup and analytics, 30 days post-launch support</td></tr>
<tr><td>Shopify / e-commerce</td><td>₹1,20,000</td><td>5–8 weeks</td><td>Custom Shopify theme, product and collection setup, payments, shipping and tax for your markets, conversion-focused product page and checkout, launch support</td></tr>
<tr><td>Design &amp; development partner</td><td>₹35,000 per month</td><td>Ongoing, 30 days’ notice</td><td>A senior designer and developer on call for your roadmap</td></tr>
</tbody>
</table>

<p>Every project is quoted at a fixed price before work starts. Payment is 50% at kick-off and 50% at launch, and Indian invoices include 18% GST. You can read the full scope on our <a href="/services">services and pricing page</a> or on the <a href="/web">web development page</a>.</p>

<h2>Why do quotes for the same website vary so much?</h2>

<p>Two quotes that look similar on one line often cover very different amounts of work. These are the variables that move the number most:</p>

<ul>
<li><strong>Custom design versus a bought theme.</strong> A theme saves money, but your site ends up sharing its layout and quirks with thousands of others.</li>
<li><strong>Copywriting and content.</strong> Someone has to write clear headings, service descriptions and FAQs. If you cannot supply polished text, the quote must include writing time.</li>
<li><strong>Photography.</strong> Real photos of your team, premises and work build trust. Stock images are cheaper and usually look it.</li>
<li><strong>Pages and templates.</strong> Five unique page templates is a different job from twenty, and a blog, careers section or case studies each add design and build time.</li>
<li><strong>Integrations.</strong> Payments, CRM, email marketing, booking systems, inventory and shipping each need connecting and testing.</li>
<li><strong>SEO and performance.</strong> Structured data, title and description work, image optimisation and mobile speed taken seriously add hours, and they pay back for years.</li>
<li><strong>Support after launch.</strong> A proper handover, documentation and a support window cost something. Quotes that end at launch are cheaper for a reason.</li>
<li><strong>Migrations.</strong> Moving from an old site means redirects and care for pages that already rank in Google. Rushing this step can cost years of traffic.</li>
</ul>

<h2>What running costs do owners forget?</h2>

<p>The build is a one-time cost, but a website also has small ongoing costs. Budget for them before you start:</p>

<ul>
<li><strong>Domain name.</strong> Registered in your own name, renewed yearly. It usually costs less than a few thousand rupees a year, and you should own the account.</li>
<li><strong>Hosting and infrastructure.</strong> Billed by the hosting or platform provider at their rates. Our builds typically run on Vercel or the Shopify platform, and we confirm what you will pay before anything is purchased.</li>
<li><strong>Business email.</strong> Google Workspace or a similar service if you want addresses on your domain.</li>
<li><strong>Maintenance and updates.</strong> Small changes, new pages, software updates and security patches. This is part of our ₹35,000 monthly partner plan if you need regular help.</li>
<li><strong>Marketing.</strong> A website is where marketing lands. Budget separately for Google Ads, Meta ads or content if you want faster enquiries.</li>
<li><strong>Content and photography.</strong> New services, offers and seasonal campaigns need fresh photos and copy.</li>
</ul>

<h2>DIY, freelancer or studio: which is right for you?</h2>

<table>
<thead><tr><th>Option</th><th>Indicative cost</th><th>Strengths</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>DIY website builder</td><td>Subscription from a few hundred rupees a month</td><td>Cheapest way to test an idea; you stay in control</td><td>Generic look, limited search setup, time spent learning</td></tr>
<tr><td>Freelancer</td><td>₹25,000–₹1,00,000</td><td>Direct contact, flexible scope, lower cost</td><td>Availability and continuity; check recent live work</td></tr>
<tr><td>Studio</td><td>₹90,000 and up</td><td>Design, copy, build, SEO and support handled as one project</td><td>Higher upfront cost than a theme</td></tr>
</tbody>
</table>

<p>There is no single right answer. If you are still validating a product, a simple builder or a small freelance project may be enough. If your website needs to bring in enquiries for a service business, the studio route usually pays for itself through better clarity and fewer missed leads.</p>

<h2>How can you keep costs down without cutting corners?</h2>

<ul>
<li><strong>Prepare your content.</strong> Gather accurate service details, photos and common questions before kick-off. It reduces back-and-forth and speeds up the timeline.</li>
<li><strong>Limit templates, not quality.</strong> One strong home page, one service template and one contact page can cover a lot without losing quality.</li>
<li><strong>Phase the extras.</strong> Launch with the core pages, then add a blog, case studies or booking step once the site is bringing enquiries.</li>
<li><strong>Choose a fixed scope.</strong> A clearly defined project prevents the “while we’re at it” changes that inflate invoices.</li>
<li><strong>Start with the pages that sell.</strong> Someone deciding whether to call you needs services, proof and contact details first, not an about page written five years ago.</li>
</ul>

<h2>How do payments and taxes work?</h2>

<p>We send a fixed quote after a free 30-minute call. Payment is 50% at kick-off and 50% at launch, and there is no hourly billing once the quote is agreed. Indian invoices include 18% GST, and international clients are invoiced in EUR, GBP, USD, AED or AUD. Read more on the <a href="/blog/website-speed-optimization-slow-website-losing-customers">speed and performance</a> side of a good build, see the <a href="/blog/5-signs-business-needs-new-website">five signs your business needs a new website</a>, or find out how we work with businesses in <a href="/web-design-durgapur">Durgapur</a>.</p>

<p>Want an exact number for your business? <a href="/contact">Book a free 30-minute call</a> or message us on WhatsApp. Official guidance on choosing a web partner is also available from <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer">Google’s SEO starter guide</a>.</p>

<h2>Frequently asked questions about website costs in India</h2>

<h3>How much should a small business website cost in India?</h3>
<p>For a professional custom website, expect from about ₹90,000 before GST at the studio level. Smaller freelance projects can cost less, and template sites less still. Decide based on what the site needs to do: a brochure site and an enquiry-generating asset are different products.</p>

<h3>Is a cheap website worth it?</h3>
<p>Sometimes, if you need a simple presence quickly and know the limitations. The trouble comes when a low-cost theme is expected to rank in Google, load fast and convert visitors without any of the supporting work. Upgrades usually cost more than doing it properly once.</p>

<h3>What is included in your website price?</h3>
<p>Strategy and sitemap, custom design, Next.js or Webflow build, CMS, SEO setup and analytics, and 30 days of post-launch support. Projects start at ₹90,000 before GST and typically take four to six weeks from kick-off.</p>

<h3>Do you charge extra for SEO?</h3>
<p>Basic on-page SEO setup, including titles, descriptions, clean structure and analytics, is part of every website build. Ongoing SEO campaigns, content marketing and ads are separate services. Our marketing page explains what ongoing help involves.</p>

<h3>Can I pay in instalments?</h3>
<p>Payment is 50% at kick-off and 50% at launch. For larger projects with clear phases, other milestones can be agreed in the proposal. The total stays fixed, so you always know what you are paying and when.</p>

<h3>Do prices include GST?</h3>
<p>No. Indian invoices include 18% GST on top of the quoted figure. International invoices are raised in EUR, GBP, USD, AED or AUD, and any local tax treatment depends on your country. Your accountant can confirm how to record the invoice.</p>
`;

const websiteCostIndiaFaqs = [
  {
    question: 'How much should a small business website cost in India?',
    answer:
      'For a professional custom website, expect from about ₹90,000 before GST at the studio level. Smaller freelance projects can cost less, and template sites less still. Decide based on what the site needs to do: a brochure site and an enquiry-generating asset are different products.',
  },
  {
    question: 'Is a cheap website worth it?',
    answer:
      'Sometimes, if you need a simple presence quickly and know the limitations. The trouble comes when a low-cost theme is expected to rank in Google, load fast and convert visitors without any of the supporting work. Upgrades usually cost more than doing it properly once.',
  },
  {
    question: 'What is included in your website price?',
    answer:
      'Strategy and sitemap, custom design, Next.js or Webflow build, CMS, SEO setup and analytics, and 30 days of post-launch support. Projects start at ₹90,000 before GST and typically take four to six weeks from kick-off.',
  },
  {
    question: 'Do you charge extra for SEO?',
    answer:
      'Basic on-page SEO setup, including titles, descriptions, clean structure and analytics, is part of every website build. Ongoing SEO campaigns, content marketing and ads are separate services. Our marketing page explains what ongoing help involves.',
  },
  {
    question: 'Can I pay in instalments?',
    answer:
      'Payment is 50% at kick-off and 50% at launch. For larger projects with clear phases, other milestones can be agreed in the proposal. The total stays fixed, so you always know what you are paying and when.',
  },
  {
    question: 'Do prices include GST?',
    answer:
      'No. Indian invoices include 18% GST on top of the quoted figure. International invoices are raised in EUR, GBP, USD, AED or AUD, and any local tax treatment depends on your country. Your accountant can confirm how to record the invoice.',
  },
];

/* ------------------------------------------------------------------ Post 5 */

const instagramContent = `
<p>The point of Instagram for a local business is not follower count. It is showing proof of your work, a little personality and a clear way to enquire through DM, call or WhatsApp. Post a mix of ten practical content types, repeat the ones that earn saves, replies and messages, and treat every post as a signpost back to your business.</p>

<h2>Why should a local business use Instagram in 2026?</h2>

<p>Instagram is where many customers in Kolkata, Durgapur and beyond scroll every day. For visual trades such as salons, restaurants, interior designers, boutiques, gyms and clinics, it doubles as a portfolio. For less visual services it still builds familiarity, so when someone needs your service, your name feels familiar.</p>

<p>Instagram works best as part of a wider setup. It brings attention; your <a href="/blog/why-every-local-business-kolkata-needs-website-2026">business website</a> and <a href="/blog/whatsapp-marketing-local-businesses-guide-2026">WhatsApp Business</a> turn that attention into enquiries you can track. A complete <a href="/blog/google-my-business-optimization-rank-1-google-maps">Google Business Profile</a> catches people searching nearby too.</p>

<h2>10 Instagram post ideas for local businesses</h2>

<ol>
<li><strong>Before-and-after results.</strong> Interior designers, salons, dentists, gyms and repair services can show transformations with a two-image carousel. Get the customer’s permission first and never fake the edit.</li>
<li><strong>Behind the scenes.</strong> Your team at work, the kitchen before opening, a delivery arriving, a project halfway through. People connect with the people behind a business.</li>
<li><strong>Customer reviews and messages.</strong> Share a genuine Google review or a thank-you message with permission. Screenshots of real words are more convincing than any graphic saying “trusted by many”.</li>
<li><strong>Quick tips and how-tos.</strong> Short practical advice related to your service: “How to care for your hair after smoothing”, “Three signs your wiring needs checking”. Tip posts get saved and shared.</li>
<li><strong>Team introductions.</strong> One post per team member with their role, how long they have worked with you and one thing they enjoy. Customers like knowing who they will meet.</li>
<li><strong>Local content.</strong> Pujo specials, monsoon care, exam season, local festivals, neighbourhood events or weather-related tips. Local relevance makes posts shareable within your own city.</li>
<li><strong>Short process reels.</strong> Fifteen to thirty seconds of a dish being cooked, a room being styled, a repair completed or a product packed. Keep them vertical, captioned and under half a minute.</li>
<li><strong>Offers and announcements.</strong> New arrivals, limited-time offers, new opening hours or a new branch. One offer per post, a strong visual and a clear instruction such as “Message us to book”.</li>
<li><strong>FAQ posts.</strong> Turn the questions your staff answer every day into a carousel: “How much does a consultation cost?”, “How long does a fitting take?”, “Do you deliver?”. These posts answer a real need and reduce repetitive DMs.</li>
<li><strong>Milestones and celebrations.</strong> A new qualification, a completed project, a teamwork anniversary or a local award. Genuine milestones give people a reason to celebrate with you.</li>
</ol>

<h2>How often should a local business post?</h2>

<p>Consistency beats frequency. A realistic rhythm for a small team is three feed posts a week, one or two short reels a week and a few Stories most days showing small day-to-day moments. Keep promotions to about one in five posts; the rest should be useful, human or proof.</p>

<p>Batch your content once a week so posting does not depend on someone feeling inspired between customers. Our <a href="/blog/social-media-content-calendar-plan-30-days">30-day content calendar</a> gives you a weekly formula to follow.</p>

<h2>How do you turn followers into enquiries?</h2>

<ul>
<li><strong>Use a single obvious next step.</strong> Put a WhatsApp, call or enquiry link in your bio and mention it in captions. If you have a website, link the most relevant page, such as a service or contact page.</li>
<li><strong>Tag your location.</strong> Location tags help people nearby discover you and add context to your posts.</li>
<li><strong>Use saveable highlights.</strong> Group Stories into highlights such as Services, Prices, Reviews, FAQ and Location so new visitors can find answers quickly.</li>
<li><strong>Reply quickly.</strong> When someone asks a question in comments or DMs, answer with a clear next step rather than “check DM” on every post.</li>
<li><strong>Pin three posts.</strong> Choose the three that explain who you are, what you do and how to work with you.</li>
<li><strong>Write searchable captions.</strong> Mention your city, neighbourhood and main service in plain words so Instagram search can surface older posts.</li>
</ul>

<h2>What should a local business avoid on Instagram?</h2>

<ul>
<li>Buying followers or engagement. It looks convincing for a day and then suppresses your real reach.</li>
<li>Reposting other people’s photos without credit or permission.</li>
<li>Heavy filters and edits that misrepresent your work, products or premises.</li>
<li>Sending unsolicited sales messages to people who never asked.</li>
<li>Posting only offers. People unfollow accounts that feel like a price list.</li>
<li>Leaving comments and DMs unanswered for days while enquiry-focused posts go out.</li>
</ul>

<h2>What should you measure?</h2>

<p>Follower count is the least useful number. Look at saves, shares, profile visits, link clicks and, most importantly, how many conversations turn into enquiries. Once a month, open your Insights and write down which three posts produced the most saves, replies or messages. Do more of those, and drop formats that consistently get none.</p>

<p>If you would like a hand planning or producing content, see our <a href="/marketing">marketing services</a> or <a href="/services">services and pricing</a>. For more reading, start with our <a href="/blog/google-ads-vs-facebook-ads-which-better-business">Google Ads vs Facebook Ads</a> guide. Meta publishes sending cost and creative guidance on the <a href="https://www.facebook.com/business/help" target="_blank" rel="noopener noreferrer">Meta Business Help Center</a>.</p>

<h2>Frequently asked questions about Instagram marketing</h2>

<h3>How many followers does a local business need on Instagram?</h3>
<p>There is no threshold. A few hundred active local followers who save, share and message can bring more work than thousands of passive ones. Focus on posts that produce enquiries rather than chasing a round number.</p>

<h3>Should I use Instagram Stories, Reels or both?</h3>
<p>Both. Stories are good for daily personality, offers and quick polls, while Reels reach people who do not follow you yet. Start with one or two Reels a week and keep Stories casual and regular.</p>

<h3>How many hashtags should I use?</h3>
<p>A handful of relevant tags is enough: a mix of local, niche and service tags. Ten broad tags do less for you than a few specific ones that describe exactly what you do and where. Put them in the caption or first comment, and keep them consistent with the post.</p>

<h3>Can I run Instagram ads without a website?</h3>
<p>Yes, click-to-WhatsApp or message ads can work for simple enquiries. A website usually improves tracking and trust, and it gives you a place to send people for detailed services or pricing. Read our Facebook ads guide for the full setup.</p>

<h3>How do I get more reviews from Instagram customers?</h3>
<p>After a job or sale, send a short thank-you message with a direct link to your Google Business Profile and ask for an honest review. Instagram is great for starting the relationship, but reviews on Google help more people find you.</p>

<h3>Who writes the posts if I am busy?</h3>
<p>You can batch a week of content in one short session, or bring in a marketing partner for captions and design. Our marketing services cover content planning and production if you would rather keep your own time for customers.</p>
`;

const instagramFaqs = [
  {
    question: 'How many followers does a local business need on Instagram?',
    answer:
      'There is no threshold. A few hundred active local followers who save, share and message can bring more work than thousands of passive ones. Focus on posts that produce enquiries rather than chasing a round number.',
  },
  {
    question: 'Should I use Instagram Stories, Reels or both?',
    answer:
      'Both. Stories are good for daily personality, offers and quick polls, while Reels reach people who do not follow you yet. Start with one or two Reels a week and keep Stories casual and regular.',
  },
  {
    question: 'How many hashtags should I use?',
    answer:
      'A handful of relevant tags is enough: a mix of local, niche and service tags. Ten broad tags do less for you than a few specific ones that describe exactly what you do and where. Put them in the caption or first comment, and keep them consistent with the post.',
  },
  {
    question: 'Can I run Instagram ads without a website?',
    answer:
      'Yes, click-to-WhatsApp or message ads can work for simple enquiries. A website usually improves tracking and trust, and it gives you a place to send people for detailed services or pricing. Read our Facebook ads guide for the full setup.',
  },
  {
    question: 'How do I get more reviews from Instagram customers?',
    answer:
      'After a job or sale, send a short thank-you message with a direct link to your Google Business Profile and ask for an honest review. Instagram is great for starting the relationship, but reviews on Google help more people find you.',
  },
  {
    question: 'Who writes the posts if I am busy?',
    answer:
      'You can batch a week of content in one short session, or bring in a marketing partner for captions and design. Our marketing services cover content planning and production if you would rather keep your own time for customers.',
  },
];

/* ------------------------------------------------------------------ Export */

export const LEGACY_BLOG_POSTS_1: BlogPost[] = [
  {
    id: 'local-why-every-local-business-kolkata-needs-website-2026',
    title: 'Why Every Local Business in Kolkata Needs a Website in 2026',
    slug: 'why-every-local-business-kolkata-needs-website-2026',
    excerpt:
      'Word of mouth still wins work in Kolkata, but buyers check online first. Here is what a practical business website should do for a local shop or clinic in 2026.',
    content: kolkataWebsiteContent.trim(),
    date: '2026-10-20T10:00:00.000Z',
    updated: '2027-01-02T09:15:00.000Z',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop',
    category: 'Digital Marketing',
    tags: ['website', 'local business', 'Kolkata', 'digital presence', 'small business'],
    readingTime: 7,
    author: AUTHOR_SHIVAY,
    faqs: kolkataWebsiteFaqs,
  },
  {
    id: 'local-facebook-ads-local-businesses-complete-guide-beginners',
    title: 'Facebook Ads for Local Businesses: A Complete Guide for Beginners',
    slug: 'facebook-ads-local-businesses-complete-guide-beginners',
    excerpt:
      'A plain-English walkthrough of Facebook and Instagram ads for local businesses: page setup, audiences, creative, budgets, tracking and the mistakes to avoid.',
    content: facebookAdsContent.trim(),
    date: '2026-10-18T10:00:00.000Z',
    updated: '2027-01-02T09:14:00.000Z',
    coverImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=450&fit=crop',
    category: 'Digital Marketing',
    tags: ['Facebook ads', 'local business', 'social media marketing', 'advertising', 'Meta ads'],
    readingTime: 8,
    author: AUTHOR_SHIVAY,
    faqs: facebookAdsFaqs,
  },
  {
    id: 'local-google-my-business-optimization-rank-1-google-maps',
    title: 'Google Business Profile Optimization: How to Get Found on Google Maps',
    slug: 'google-my-business-optimization-rank-1-google-maps',
    excerpt:
      'Google Business Profile, formerly Google My Business, decides whether your shop shows up in Maps. Here is how to claim, complete and keep it updated in 2026.',
    content: gmbContent.trim(),
    date: '2026-10-15T10:00:00.000Z',
    updated: '2027-01-02T09:13:00.000Z',
    coverImage: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=800&h=450&fit=crop',
    category: 'Digital Marketing',
    tags: ['Google My Business', 'local SEO', 'Google Maps', 'GMB optimization', 'local search'],
    readingTime: 8,
    author: AUTHOR_SHIVAY,
    faqs: gmbFaqs,
  },
  {
    id: 'local-business-website-cost-india-2026',
    title: 'How Much Does a Business Website Cost in India in 2026?',
    slug: 'business-website-cost-india-2026',
    excerpt:
      'What a business website actually costs in India in 2026, what changes the quote, the running costs owners forget, and real starting prices from our studio.',
    content: websiteCostIndiaContent.trim(),
    date: '2026-10-12T10:00:00.000Z',
    updated: '2027-01-02T09:12:00.000Z',
    coverImage: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800&h=450&fit=crop',
    category: 'Web Development',
    tags: ['website cost', 'web development', 'India', 'pricing', 'small business website'],
    readingTime: 8,
    author: AUTHOR_SHIVAY,
    faqs: websiteCostIndiaFaqs,
  },
  {
    id: 'local-instagram-marketing-local-businesses-10-post-ideas',
    title: 'Instagram Marketing for Local Businesses: 10 Post Ideas That Actually Work',
    slug: 'instagram-marketing-local-businesses-10-post-ideas',
    excerpt:
      'Ten practical Instagram post ideas for local businesses, plus a realistic posting rhythm, a simple content mix and how to turn followers into enquiries.',
    content: instagramContent.trim(),
    date: '2026-10-10T10:00:00.000Z',
    updated: '2027-01-02T09:11:00.000Z',
    coverImage: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&h=450&fit=crop',
    category: 'Digital Marketing',
    tags: ['Instagram', 'social media', 'content ideas', 'local business', 'marketing'],
    readingTime: 7,
    author: AUTHOR_KUSHANKUR,
    faqs: instagramFaqs,
  },
];
