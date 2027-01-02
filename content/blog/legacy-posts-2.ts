import type { BlogPost } from '@/lib/blog';
import { AUTHOR_SHIVAY, AUTHOR_KUSHANKUR } from './authors';

/**
 * Legacy posts migrated from Supabase into repo-local content (batch 2 of 3).
 * Rewritten in January 2027; original slugs, publish dates, covers, categories,
 * tags and authors kept.
 */

/* ------------------------------------------------------------------ Post 6 */

const seoSmallBusinessContent = `
<p>SEO for a small business comes down to three things: a fast, clear website that answers what customers search for, a complete Google Business Profile, and a steady flow of genuine reviews and consistent listings. Get those right before you consider buying links or chasing tricks. Most local businesses do not need a complicated strategy; they need the basics finished properly and maintained.</p>

<h2>What is SEO in plain language?</h2>

<p>SEO, or search engine optimisation, is the work that helps your business appear when someone searches for what you offer on Google. For a local business there are two fronts. One is the map results, driven mainly by your Google Business Profile and reviews. The other is the ordinary search results below the map, where your website pages can appear for service and location searches.</p>

<p>You do not need to become a technician. You need to understand what Google is trying to do: show the most relevant, trustworthy and easy-to-use page for each search. Every sensible SEO task simply makes your business clearer, more credible or easier to use.</p>

<h2>What should you fix on your website first?</h2>

<p>Start with the pages you already have. These changes usually make the biggest difference and cost nothing but time:</p>

<ul>
<li><strong>Unique page titles and descriptions.</strong> Every page needs its own title and meta description that say what the page offers and where you are. No two pages should share the same title.</li>
<li><strong>One clear H1 per page.</strong> The main heading should match the search wording closely, without keyword stuffing.</li>
<li><strong>A page for each main service.</strong> A single page trying to cover everything ranks for nothing in particular. Give each service its own page with real detail.</li>
<li><strong>Answers to real questions.</strong> Add a visible FAQ section based on questions customers ask you, with matching FAQ structured data for search engines and AI answer tools.</li>
<li><strong>Descriptive image alt text.</strong> Tell Google and screen readers what each photo shows.</li>
<li><strong>Internal links.</strong> Link from your homepage and service pages to related pages, and from articles back to the services they mention.</li>
<li><strong>Mobile speed and stability.</strong> Test your site on a phone and with Google PageSpeed Insights. Our guide to <a href="/blog/website-speed-optimization-slow-website-losing-customers">website speed</a> explains the common fixes.</li>
<li><strong>Business details everywhere.</strong> Name, address, phone and hours should be identical in the footer, the contact page and your Google Business Profile.</li>
</ul>

<p>If your site is several years old and failing on mobile, speed and clarity together, it may be cheaper to rebuild than to patch. Our article on the <a href="/blog/5-signs-business-needs-new-website">five signs you need a new website</a> helps you judge, and our <a href="/blog/business-website-cost-india-2026">website cost guide for India</a> shows what a rebuild involves.</p>

<h2>How does Google Business Profile fit in?</h2>

<p>For a local business, your Google Business Profile is often more important than your website for map searches. When someone searches for a service near them, Google shows a map with a handful of businesses. Your profile decides whether you are in that set.</p>

<p>Claim and verify the listing, choose the most specific category, complete every section, add real photos regularly and collect honest reviews. Our step-by-step <a href="/blog/google-my-business-optimization-rank-1-google-maps">Google Business Profile guide</a> walks through each field, and the <a href="/blog/how-to-get-more-google-reviews-business-ethically">reviews guide</a> covers how to ask without breaking Google’s rules.</p>

<h2>Which off-site signals matter?</h2>

<p>“Off-site” means everything that happens outside your own website. For local search, a few things carry most of the weight:</p>

<table>
<thead><tr><th>Signal</th><th>What good looks like</th><th>Why it helps</th></tr></thead>
<tbody>
<tr><td>Reviews</td><td>A steady flow of recent, honest reviews on your Google Business Profile, with replies</td><td>Influences map ranking and gives buyers confidence</td></tr>
<tr><td>Directory listings</td><td>Accurate entries on relevant local directories and industry sites</td><td>Confirms your business exists and where it operates</td></tr>
<tr><td>NAP consistency</td><td>Same business name, address and phone number everywhere</td><td>Prevents Google from mixing up your details with another business</td></tr>
<tr><td>Local relationships</td><td>Sponsorships, community events, chamber or association memberships, partnerships</td><td>Earns genuine mentions and links from local sites</td></tr>
<tr><td>Social profiles</td><td>Active, complete pages on the platforms your customers use</td><td>Gives people another way to check you are real and reachable</td></tr>
</tbody>
</table>

<p>Be careful with anyone offering hundreds of links for a small fee, or guaranteed first-place rankings. Genuine authority builds slowly through useful content, real relationships and satisfied customers. Buying links or fake reviews breaks search engine guidelines and puts your business at risk.</p>

<h2>How long does SEO take?</h2>

<p>Be sceptical of anyone who gives you an exact date for page-one rankings. Timelines depend on your starting point, competition, how often you publish and how quickly customers leave reviews. That said, here is a realistic way to think about it:</p>

<ul>
<li><strong>Days to weeks:</strong> technical fixes, title updates and new pages can be crawled and indexed fairly quickly. Profile changes on Google Business Profile may show within days.</li>
<li><strong>One to three months:</strong> new services pages and reviews start to settle, and you can see early movement on less competitive searches.</li>
<li><strong>Three to six months and beyond:</strong> competitive local searches usually require consistent work over a longer period: more content, more reviews, better links and a stronger website.</li>
</ul>

<p>SEO compounds. A page that ranks well keeps bringing enquiries for months without extra spend per click, which is why it is worth doing alongside paid ads rather than instead of them.</p>

<h2>What are quick wins you can do this month?</h2>

<ol>
<li>Add your city or service area to the title tags of your key pages, written naturally.</li>
<li>Claim and complete your Google Business Profile if you have not already.</li>
<li>Ask five recent satisfied customers for an honest Google review using a direct link.</li>
<li>Rewrite your homepage headline so a first-time visitor understands what you do in five seconds.</li>
<li>Check every page on a real phone. Fix text that is too small and buttons that are hard to tap.</li>
<li>List your business on the directories customers actually check in your industry, with identical details.</li>
<li>Add an FAQ section with five questions to your main service page and mark it up with FAQ structured data.</li>
</ol>

<h2>Should you do SEO or Google Ads first?</h2>

<p>They do different jobs. SEO builds a base of free organic and map visibility over time. Ads let you buy visibility immediately while that base matures. If you need enquiries this month, start with a small, well-targeted ad budget and do the SEO basics in parallel. Our guides to <a href="/blog/google-ads-vs-facebook-ads-which-better-business">Google Ads vs Facebook Ads</a> and <a href="/blog/get-found-in-ai-search-geo-guide-2026">getting found in AI search</a> explain where each channel fits.</p>

<p>If you want help with the technical basics or an ongoing plan, see our <a href="/marketing">marketing and SEO services</a>, read about our <a href="/web">web development work</a> or <a href="/contact">book a free 30-minute call</a>. Google’s own <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer">SEO starter guide</a> is a useful reference if you prefer to do it yourself.</p>

<h2>Frequently asked questions about SEO for small businesses</h2>

<h3>How much does SEO cost for a small business?</h3>
<p>It depends on whether you do it yourself or hire help. Basic fixes and a complete Google Business Profile cost only time. Ongoing agency or freelance support varies widely based on scope and competition, so agree a written scope, a fixed monthly fee and a clear list of deliverables before you start.</p>

<h3>How long until I see results from SEO?</h3>
<p>Technical fixes can be picked up in days to weeks, while competitive local searches usually take months of steady work. Reviews and map results often move sooner than ordinary search rankings. Anyone promising a specific position by a fixed date is guessing.</p>

<h3>Is SEO worth it for a very small local business?</h3>
<p>Yes, if your customers search for what you do. Even a simple five-page site with a complete Google Business Profile and genuine reviews can capture nearby searches without paying for every click. The work is mostly a one-time setup plus light upkeep.</p>

<h3>Do I need to blog for SEO?</h3>
<p>No. A strong homepage and one page per service will do more for a local business than an irregular blog. Publish articles only when you can answer a real customer question better than the pages already ranking.</p>

<h3>What is local SEO?</h3>
<p>Local SEO is the work of appearing in map results and location-based searches: your Google Business Profile, reviews, consistent business details and website pages that mention the areas you serve.</p>

<h3>Can I do SEO myself?</h3>
<p>Yes. Many owners handle their Google Business Profile, reviews and basic page copy themselves. Bring in help for technical work such as site speed, structured data, migrations or larger content plans, or when you simply do not have the time.</p>
`;

const seoSmallBusinessFaqs = [
  {
    question: 'How much does SEO cost for a small business?',
    answer:
      'It depends on whether you do it yourself or hire help. Basic fixes and a complete Google Business Profile cost only time. Ongoing agency or freelance support varies widely based on scope and competition, so agree a written scope, a fixed monthly fee and a clear list of deliverables before you start.',
  },
  {
    question: 'How long until I see results from SEO?',
    answer:
      'Technical fixes can be picked up in days to weeks, while competitive local searches usually take months of steady work. Reviews and map results often move sooner than ordinary search rankings. Anyone promising a specific position by a fixed date is guessing.',
  },
  {
    question: 'Is SEO worth it for a very small local business?',
    answer:
      'Yes, if your customers search for what you do. Even a simple five-page site with a complete Google Business Profile and genuine reviews can capture nearby searches without paying for every click. The work is mostly a one-time setup plus light upkeep.',
  },
  {
    question: 'Do I need to blog for SEO?',
    answer:
      'No. A strong homepage and one page per service will do more for a local business than an irregular blog. Publish articles only when you can answer a real customer question better than the pages already ranking.',
  },
  {
    question: 'What is local SEO?',
    answer:
      'Local SEO is the work of appearing in map results and location-based searches: your Google Business Profile, reviews, consistent business details and website pages that mention the areas you serve.',
  },
  {
    question: 'Can I do SEO myself?',
    answer:
      'Yes. Many owners handle their Google Business Profile, reviews and basic page copy themselves. Bring in help for technical work such as site speed, structured data, migrations or larger content plans, or when you simply do not have the time.',
  },
];

/* ------------------------------------------------------------------ Post 7 */

const newWebsiteSignsContent = `
<p>Your website needs replacing when it fails on mobile, loads slowly, cannot be updated without a developer, brings in no enquiries, or looks older than your business. If two or more of those sound familiar, a rebuild is usually cheaper than patching. Here are the five signs in detail, and a practical plan for what to do next.</p>

<h2>1. Does your website fail the phone test?</h2>

<p>Most people who find a local business open its website on a phone. Google also uses the mobile version of your site for indexing, so a desktop-only design is a liability twice over. Open your own site on a phone and try to use it as a customer would.</p>

<ul>
<li>Can you read the text without pinching to zoom?</li>
<li>Are the buttons and links easy to tap, with enough space around them?</li>
<li>Is the phone number or WhatsApp button visible without hunting?</li>
<li>Do images fit the screen instead of spilling off it?</li>
<li>Does the page finish loading in a few seconds on mobile data?</li>
</ul>

<p>If the answer to any of those is no, customers are leaving before they read your offer. Our guide to <a href="/blog/website-speed-optimization-slow-website-losing-customers">website speed</a> explains how to test this properly.</p>

<h2>2. Is it slow to load?</h2>

<p>Speed affects both patience and ranking. People close slow tabs, and a slow site makes a small business look careless even when the work is excellent. Run your homepage through Google PageSpeed Insights on mobile and look at the real-world field data as well as the lab score.</p>

<p>Often the causes are large uncompressed images, a heavy theme, too many plugins or scripts, or weak shared hosting. Some of these can be fixed on an existing site. If the site is built on a stack that fights every improvement, a rebuild on modern foundations is the cleaner answer.</p>

<h2>3. Can you update it yourself?</h2>

<p>Your website should not require a phone call to your developer every time you change a price, add a service, update opening hours or publish an offer. A website you cannot edit is a website that quietly goes out of date.</p>

<p>Ask yourself when the site was last updated. If the answer is “when it was built”, you either need a content management system you are comfortable with, or a developer on a maintenance plan. If the current platform makes simple edits scary, raising a rebuild is reasonable.</p>

<h2>4. Does it bring in enquiries?</h2>

<p>A brochure site that nobody contacts you from is doing half a job. A useful website is designed around one or two actions: calling, messaging on WhatsApp, booking a call or filling a form. Check whether your site has these problems:</p>

<ul>
<li>No phone or WhatsApp button visible on every page.</li>
<li>The contact form is buried at the bottom of a long contact page, or worse, broken.</li>
<li>No clear reason for visitors to get in touch this week.</li>
<li>Homepage packed with company history instead of services and proof.</li>
<li>Ads or social posts sent to the homepage instead of a <a href="/blog/landing-page-design-7-elements-convert-visitors-customers">focused landing page</a>.</li>
</ul>

<p>If enquiries matter to you, look at our <a href="/portfolio/websites">website case studies</a> to see how a clear structure and strong calls to action change that.</p>

<h2>5. Does it look older than your business?</h2>

<p>Your website is often the first impression, and people judge credibility in seconds. Stock photos of handshakes, cramped layouts, small grey text, inconsistent branding or a leftover free-theme footer all quietly tell visitors you are behind the times.</p>

<p>Modern websites are not about flashy animations. They are clean, fast, readable, consistent with your brand and designed first for a phone. If your site looks like it was built years ago and you feel uneasy sending the link to a client, that is a sign worth listening to.</p>

<h2>What should you do if two or more signs sound familiar?</h2>

<ol>
<li><strong>Audit what you already have.</strong> Check mobile usability, speed, contact paths and which pages actually bring enquiries before you spend anything.</li>
<li><strong>Define the one job of the new site.</strong> Calls? WhatsApp messages? Booked consultations? Product orders? Write it down.</li>
<li><strong>Gather content and photos.</strong> A rebuild stalls when content is missing. Real photos of your team, premises and work matter most.</li>
<li><strong>Choose a partner who asks about your customers.</strong> Look at live sites they built and ask who will actually do the work.</li>
<li><strong>Agree scope, price and dates in writing.</strong> A custom website usually takes four to six weeks, brand identity three to four weeks and a Shopify store five to eight weeks. At FormiqStudio, prices start at ₹90,000 for a website, ₹60,000 for brand identity and ₹1,20,000 for ecommerce, before GST, with 50% payable at kick-off and 50% at launch.</li>
</ol>

<h2>Should you redesign or rebuild?</h2>

<p>If the current platform is stable, fast and easy for you to edit, a redesign of the templates and content may be enough. If the platform itself is slow, outdated or brittle, a rebuild pays back quickly. Either way, keep your existing URLs where possible and plan redirects for any that change, so search rankings you have earned are not lost. Our <a href="/blog/seo-small-businesses-simple-guide">SEO guide</a> covers the basics of protecting visibility during a move.</p>

<p>If you are unsure which option suits you, <a href="/contact">book a free 30-minute call</a> and we will look at your current site with you. You can also see <a href="/services">what a project includes and what it costs</a> or read <a href="/blog/business-website-cost-india-2026">how much a business website costs in India</a>. For the technical side of keeping a site healthy, Google’s <a href="https://web.dev/articles/vitals" target="_blank" rel="noopener noreferrer">Core Web Vitals guide</a> is a good reference.</p>

<h2>Frequently asked questions about redesigning a website</h2>

<h3>How do I know if my website needs a redesign or just a refresh?</h3>
<p>If the design feels dated but the site is fast, secure, mobile-friendly and easy for you to update, a refresh of layout, copy and calls to action may be enough. If the platform is slow, hard to edit or breaks on phones, a rebuild is usually better value.</p>

<h3>How long does a new website take?</h3>
<p>At FormiqStudio a custom website usually takes four to six weeks, a Shopify store five to eight weeks and brand identity three to four weeks. The main variable is how quickly content and feedback come back from your side.</p>

<h3>Will a new website hurt my Google rankings?</h3>
<p>Not if the move is planned properly. Keep URLs the same where you can, set up 301 redirects for every changed page, keep the useful content and check the live site for errors after launch. Rushing the migration is what causes lost rankings, not the redesign itself.</p>

<h3>How much does a new website cost?</h3>
<p>Our custom websites start at ₹90,000 before GST, Shopify stores at ₹1,20,000 and brand identity at ₹60,000. Payment is 50% at kick-off and 50% at launch, and every project gets a fixed quote after a free call so there are no surprises.</p>

<h3>Can I keep my old content and photos?</h3>
<p>Yes. Existing content that is accurate and helpful can be edited and reused, and real photos of your business are valuable. Part of the audit is deciding which pages are worth keeping, which need rewriting and which should be retired with redirects.</p>

<h3>Do I need a new website if I get most work from referrals?</h3>
<p>Referrals often check your website before they call. A weak site makes people hesitate even when a friend recommended you. A clear, fast site helps convert those warm leads and also catches people who search for you directly.</p>
`;

const newWebsiteSignsFaqs = [
  {
    question: 'How do I know if my website needs a redesign or just a refresh?',
    answer:
      'If the design feels dated but the site is fast, secure, mobile-friendly and easy for you to update, a refresh of layout, copy and calls to action may be enough. If the platform is slow, hard to edit or breaks on phones, a rebuild is usually better value.',
  },
  {
    question: 'How long does a new website take?',
    answer:
      'At FormiqStudio a custom website usually takes four to six weeks, a Shopify store five to eight weeks and brand identity three to four weeks. The main variable is how quickly content and feedback come back from your side.',
  },
  {
    question: 'Will a new website hurt my Google rankings?',
    answer:
      'Not if the move is planned properly. Keep URLs the same where you can, set up 301 redirects for every changed page, keep the useful content and check the live site for errors after launch. Rushing the migration is what causes lost rankings, not the redesign itself.',
  },
  {
    question: 'How much does a new website cost?',
    answer:
      'Our custom websites start at ₹90,000 before GST, Shopify stores at ₹1,20,000 and brand identity at ₹60,000. Payment is 50% at kick-off and 50% at launch, and every project gets a fixed quote after a free call so there are no surprises.',
  },
  {
    question: 'Can I keep my old content and photos?',
    answer:
      'Yes. Existing content that is accurate and helpful can be edited and reused, and real photos of your business are valuable. Part of the audit is deciding which pages are worth keeping, which need rewriting and which should be retired with redirects.',
  },
  {
    question: 'Do I need a new website if I get most work from referrals?',
    answer:
      'Referrals often check your website before they call. A weak site makes people hesitate even when a friend recommended you. A clear, fast site helps convert those warm leads and also catches people who search for you directly.',
  },
];

/* ------------------------------------------------------------------ Post 8 */

const adsComparisonContent = `
<p>Google Ads and Facebook ads do different jobs. Google Ads show your offer to people who are already searching for it, which is demand capture. Facebook and Instagram ads put your business in front of people who were not looking yet, which is demand generation. Service businesses with urgent demand usually start with Google; visual, considered or new businesses usually benefit from Meta as well.</p>

<h2>What is the real difference?</h2>

<p>When someone searches “plumber near me” or “best salon in Salt Lake”, they have a problem and want an answer now. Showing up there means catching a decision that is already being made. That is what Google Ads is built for.</p>

<p>Facebook and Instagram work differently. People are scrolling to catch up with friends or watch videos, not to shop. Your ad interrupts that scroll with a photo, video or offer that creates interest. Done well, it plants your name in someone’s mind before they need you.</p>

<h2>When does Google Ads make more sense?</h2>

<ul>
<li><strong>Urgent or emergency services.</strong> Plumbers, electricians, locksmiths, towing, pest control and similar trades get searches from people who need help today.</li>
<li><strong>Specific, searched-for services.</strong> “Dental implants in Kolkata”, “income tax filing”, “interior designer near me”. If people type it into Google, you can bid on it.</li>
<li><strong>High-intent purchases.</strong> People comparing prices or ready to book often search with brand and service names.</li>
<li><strong>Local visibility.</strong> Location targeting around your service area keeps spend focused on people who can actually buy from you.</li>
</ul>

<p>Google Ads usually costs more per click because you are bidding against competitors for the same high-intent searches. The trade-off is that those clicks often convert sooner. Success depends on a <a href="/blog/landing-page-design-7-elements-convert-visitors-customers">strong landing page</a> or clear call path, otherwise you pay for clicks that go nowhere.</p>

<h2>When do Facebook and Instagram ads make more sense?</h2>

<ul>
<li><strong>Visual businesses.</strong> Interior design, fashion, restaurants, salons, wedding services and fitness studios can show the result or the experience.</li>
<li><strong>New or unknown brands.</strong> If nobody is searching for your name yet, paid social creates awareness while your SEO builds.</li>
<li><strong>Offers and launches.</strong> New menus, seasonal collections, limited offers and events suit the visual, persuasive style of feed ads.</li>
<li><strong>Retargeting.</strong> Showing ads to people who already visited your website or watched a video is one of the most cost-effective uses of Meta ads.</li>
</ul>

<p>Meta ads often cost less per click than Google, but the person clicking is earlier in their decision. Lead quality can vary, so follow-up matters. Our <a href="/blog/facebook-ads-local-businesses-complete-guide-beginners">beginner’s guide to Facebook ads</a> covers setup and tracking, and the <a href="/blog/whatsapp-marketing-local-businesses-guide-2026">WhatsApp marketing guide</a> explains what to do when messages start arriving.</p>

<h2>Google Ads vs Facebook Ads at a glance</h2>

<table>
<thead><tr><th>Factor</th><th>Google Ads</th><th>Facebook &amp; Instagram Ads</th></tr></thead>
<tbody>
<tr><td>Intent</td><td>High: people are actively searching</td><td>Lower: you interrupt the feed to create interest</td></tr>
<tr><td>Typical cost per click</td><td>Often higher because of competition for search keywords</td><td>Often lower, but clicks are earlier in the journey</td></tr>
<tr><td>Best for</td><td>Local services, urgent needs, specific searches</td><td>Visual, lifestyle and new brands; offers; retargeting</td></tr>
<tr><td>Targeting</td><td>Search keywords, location, schedule</td><td>Location, age, interests, lookalikes, past visitors</td></tr>
<tr><td>Creative</td><td>Mostly text and small visuals plus a fast page</td><td>Images, short video, carousels, captions</td></tr>
<tr><td>Where the money goes</td><td>High intent clicks; judge cost per qualified lead</td><td>Reach and interest; judge cost per conversation and sale</td></tr>
</tbody>
</table>

<h2>How should a small business split its budget?</h2>

<p>Do not spread a small budget evenly across both platforms from day one. It is better to do one channel well, then add the second once the first is producing enquiries at a cost you can live with. When you do run both, these starting splits work for many local businesses:</p>

<ul>
<li><strong>Service businesses with urgent demand</strong> such as plumbers, doctors, lawyers and electricians: start around 70% Google Ads and 30% Meta for retargeting and awareness.</li>
<li><strong>Visual businesses</strong> such as restaurants, salons, boutiques and interior designers: start around 30% Google Ads for exact searches and 70% Meta for discovery.</li>
<li><strong>New businesses with no traffic yet:</strong> start around 40% Google and 60% Meta. Meta builds awareness, while Google catches people who heard about you and search your name.</li>
</ul>

<p>Treat those percentages as starting points, not rules. After a month, shift spend towards whichever channel brings cheaper qualified enquiries.</p>

<h2>How do you judge whether ads are working?</h2>

<p>Ignore likes, reach and clicks on their own. Track what happens after the click: calls, WhatsApp messages, form submissions, booked appointments and sales. That means:</p>

<ol>
<li>Use a numbered call system or call tracking, and log every enquiry with its source.</li>
<li>Put a conversion tag on form submissions and thank-you pages.</li>
<li>Ask new customers how they heard about you, and write the answer down.</li>
<li>Compare cost per customer, not just cost per lead. A cheap lead that never buys is expensive.</li>
</ol>

<p>Give a new campaign a week or two before judging, make one change at a time, and pause the parts that do not work. If you need help setting up tracking or managing either channel, see our <a href="/marketing">marketing services</a> and <a href="/services">pricing</a>.</p>

<p>Not sure which channel fits your business? <a href="/contact">Book a free 30-minute call</a> and we will look at your offer, your area and your budget before recommending anything. For search visibility that keeps working after ads pause, read our <a href="/blog/seo-small-businesses-simple-guide">simple SEO guide for small businesses</a>.</p>

<h2>Frequently asked questions about Google Ads and Facebook Ads</h2>

<h3>Which is cheaper for a small business, Google Ads or Facebook Ads?</h3>
<p>Facebook ads often cost less per click, but Google clicks usually come from people already searching. Judge both on cost per qualified enquiry or sale in your own account. For urgent services, Google is often more efficient; for visual and new brands, Meta often is.</p>

<h3>Can I run both at the same time?</h3>
<p>Yes, and many businesses eventually do. The catch is that a small budget spread across two platforms rarely teaches you enough. Get one channel producing enquiries first, then add the second for awareness or retargeting.</p>

<h3>Do I need a website for Google Ads?</h3>
<p>You need somewhere to send clicks: a website page or landing page with a clear action. Google Ads traffic converts best on a fast page that matches the search intent, so a site built around one action usually pays for itself.</p>

<h3>How long do ads take to work?</h3>
<p>Google Ads can produce clicks and calls within days of launch, while Meta ads usually need a week or two to exit the learning phase. Judging either channel after a couple of days gives you noise instead of data.</p>

<h3>Which is better for a local service business?</h3>
<p>For most local service businesses, Google Ads is the natural first buy because it captures people already looking. Meta ads are a strong second step for retargeting, offers and building recognition in your area.</p>

<h3>What is the minimum budget for ads?</h3>
<p>Start with an amount you can spend consistently for a few weeks and that is enough to produce meaningful data. Fewer campaigns with a workable budget beat many campaigns sharing a tiny budget. What matters most is whether each enquiry is worth more than it costs.</p>
`;

const adsComparisonFaqs = [
  {
    question: 'Which is cheaper for a small business, Google Ads or Facebook Ads?',
    answer:
      'Facebook ads often cost less per click, but Google clicks usually come from people already searching. Judge both on cost per qualified enquiry or sale in your own account. For urgent services, Google is often more efficient; for visual and new brands, Meta often is.',
  },
  {
    question: 'Can I run both at the same time?',
    answer:
      'Yes, and many businesses eventually do. The catch is that a small budget spread across two platforms rarely teaches you enough. Get one channel producing enquiries first, then add the second for awareness or retargeting.',
  },
  {
    question: 'Do I need a website for Google Ads?',
    answer:
      'You need somewhere to send clicks: a website page or landing page with a clear action. Google Ads traffic converts best on a fast page that matches the search intent, so a site built around one action usually pays for itself.',
  },
  {
    question: 'How long do ads take to work?',
    answer:
      'Google Ads can produce clicks and calls within days of launch, while Meta ads usually need a week or two to exit the learning phase. Judging either channel after a couple of days gives you noise instead of data.',
  },
  {
    question: 'Which is better for a local service business?',
    answer:
      'For most local service businesses, Google Ads is the natural first buy because it captures people already looking. Meta ads are a strong second step for retargeting, offers and building recognition in your area.',
  },
  {
    question: 'What is the minimum budget for ads?',
    answer:
      'Start with an amount you can spend consistently for a few weeks and that is enough to produce meaningful data. Fewer campaigns with a workable budget beat many campaigns sharing a tiny budget. What matters most is whether each enquiry is worth more than it costs.',
  },
];

/* ------------------------------------------------------------------ Post 9 */

const chooseAgencyContent = `
<p>Choose a digital marketing agency that shows its own marketing works, puts scope and price in writing, names who will actually do the work, reports on enquiries rather than vanity metrics, and does not lock you into a long contract. Check local relevance and ethics before you sign, and keep ownership of your domain, website, ad accounts and analytics.</p>

<h2>What should you check before shortlisting agencies?</h2>

<p>Start with the agency’s own presence. If they cannot market themselves, they are unlikely to market you well. Look at:</p>

<ul>
<li>Is their website fast, clear and easy to use on a phone?</li>
<li>Does their Google Business Profile look complete, with reviews and recent activity?</li>
<li>Are their social profiles active and consistent, or abandoned?</li>
<li>Do their own search results appear for their brand and services?</li>
<li>Do they publish real case studies with live links you can open?</li>
</ul>

<p>You do not need to hire the biggest agency in Kolkata. You need one whose own work looks like what you want for your business, and whose team you can actually reach.</p>

<h2>What should a good proposal include?</h2>

<p>An agency that asks about your goals, customers and competition before quoting is already showing its working. A proper proposal should cover:</p>

<table>
<thead><tr><th>Section</th><th>What to look for</th></tr></thead>
<tbody>
<tr><td>Goals</td><td>What success looks like in numbers you care about: calls, enquiries, sales</td></tr>
<tr><td>Scope</td><td>Exactly what they will do each month and what is excluded</td></tr>
<tr><td>Channels</td><td>Why they recommend SEO, Google Ads, Meta ads or social, not just everything</td></tr>
<tr><td>Timeline</td><td>What happens in the first 30, 60 and 90 days</td></tr>
<tr><td>Pricing</td><td>A clear fee, ad spend billed separately, and any setup charges</td></tr>
<tr><td>People</td><td>Who will do the work and who your main contact is</td></tr>
<tr><td>Reporting</td><td>What you receive each month and when</td></tr>
<tr><td>Ownership</td><td>Confirmation that your accounts, content and data belong to you</td></tr>
<tr><td>Exit</td><td>Notice period and what handover looks like if you leave</td></tr>
</tbody>
</table>

<h2>Which pricing red flags should you watch for?</h2>

<ul>
<li><strong>No ballpark before the hard sell.</strong> A genuine agency can give you a rough range after one short conversation. If they refuse until you sit through a long presentation, be careful.</li>
<li><strong>Long lock-ins.</strong> A minimum term of many months is usually a way to keep billing regardless of results. A monthly service with reasonable notice is more confident.</li>
<li><strong>Confusing ad spend and fees.</strong> Ask exactly how much goes to Google or Meta and how much is the management fee. The ad budget should be paid on an account you own.</li>
<li><strong>Hidden extras.</strong> Clarify charges for design, content writing, landing pages, landing-page changes, extra ad accounts and reporting.</li>
<li><strong>Quotes far below everyone else.</strong> If the fee looks too low to cover the work, corners get cut on content, tracking or who does the work.</li>
</ul>

<h2>What should monthly reporting show?</h2>

<p>Good reporting is boring and clear. Every month you should see what was spent, what was done, how many enquiries came in and what happens next. Look for:</p>

<ul>
<li>Enquiries by channel: calls, WhatsApp messages, forms, bookings.</li>
<li>Cost per enquiry and, where possible, cost per customer.</li>
<li>What was changed during the month and why.</li>
<li>What is working, what is being paused and what is being tested next.</li>
<li>Plain-language notes, not a dashboard screenshot with no explanation.</li>
</ul>

<p>If an agency only reports likes, reach and impressions, or says “trust us, it’s working”, that is a warning sign. Our guides on <a href="/blog/google-ads-vs-facebook-ads-which-better-business">Google Ads vs Facebook Ads</a> and <a href="/blog/seo-small-businesses-simple-guide">SEO for small businesses</a> will help you ask sharper questions.</p>

<h2>Why does local knowledge matter?</h2>

<p>Marketing a business in Kolkata and West Bengal is not the same as running a generic national campaign. Local agencies understand the neighbourhoods, the festival calendar that changes buying behaviour, the languages customers search in and which directories people actually use. They can also visit your shop, office or clinic and see how enquiries arrive in person.</p>

<p>Remote agencies can still do good work, so judge them on the same criteria. What matters is whether they ask the right questions about your local market and show they understand it. FormiqStudio is based in Durgapur, West Bengal, and works with businesses in Kolkata and across the region; we are happy to meet in person and are equally used to running projects over calls and WhatsApp.</p>

<h2>What questions should you ask before signing?</h2>

<ol>
<li>Who will personally manage my account day to day, and how many other accounts do they handle?</li>
<li>Can you show a local business you have run in the last year, and what changed?</li>
<li>What is included in the fee, and what would be billed separately?</li>
<li>How do you track leads from ads or search to actual enquiries?</li>
<li>Who owns the website, ad accounts, analytics and content?</li>
<li>What is the notice period if I want to stop?</li>
<li>What happens in the first month, and how soon do you expect the first useful data?</li>
<li>How do you handle negative reviews or questions about spending?</li>
</ol>

<h2>How should you check ethics and ownership?</h2>

<p>Ask directly how they get followers, reviews and links. The right answers are audience research, good content, genuine review requests and local relationships. Any mention of buying followers, reviews or links, bots or “guaranteed ranking” should end the conversation. Check also that your domain, hosting, Google Business Profile, Google Ads account, Meta portfolio and analytics are in your name, with the agency given access, so you never lose them if you leave.</p>

<p>We publish our <a href="/services">pricing</a> openly: websites from ₹90,000, Shopify stores from ₹1,20,000, brand identity from ₹60,000 and a monthly design and development partner from ₹35,000, before GST. If you want help with marketing on top of your site, read about our <a href="/marketing">marketing services</a>, or if you are outside Kolkata, our <a href="/web-design-durgapur">Durgapur web design page</a>. Ready to compare notes? <a href="/contact">Book a free 30-minute call</a> and we will tell you honestly whether we are the right fit.</p>

<h2>Frequently asked questions about choosing a marketing agency</h2>

<h3>How do I choose a digital marketing agency in Kolkata?</h3>
<p>Check their own website and reviews, ask for live local examples, get a written scope and price, find out who manages your account and confirm reporting and exit terms. Prefer an agency that explains its plan in plain words and talks about enquiries, not just likes and reach.</p>

<h3>How much should a digital marketing agency charge?</h3>
<p>Fees vary widely with scope. Ask for a fixed monthly fee with a clear list of deliverables, with ad spend billed separately on accounts you own. Compare several quotes on the same scope. A very cheap fee often means a template package with little real work behind it.</p>

<h3>Should I choose a local agency or a remote one?</h3>
<p>Local knowledge is helpful, but what matters most is understanding your customers and showing real results. Local agencies can visit in person, while remote agencies may offer specialist skills at a lower price. Judge both on portfolio, clarity and communication.</p>

<h3>Is a long contract necessary?</h3>
<p>Usually not. SEO and ads need consistent months to work, but that is different from a lock-in. A monthly agreement with reasonable notice gives both sides a reason to keep performing. Avoid contracts that make it expensive to leave regardless of results.</p>

<h3>What should I do if an agency guarantees first-page rankings?</h3>
<p>Treat it as a red flag. Nobody controls Google’s rankings, so guarantees usually lead to weak tactics or excuses later. Ask instead what improvements they expect to see, how they will measure them and what they will change if progress stalls.</p>

<h3>Who owns the website and ad accounts?</h3>
<p>You should. The domain, hosting, website, Google Ads account, Meta business portfolio and analytics should be in your business’s name, with the agency given collaborator access. That way you keep your assets and history if the relationship ends.</p>
`;

const chooseAgencyFaqs = [
  {
    question: 'How do I choose a digital marketing agency in Kolkata?',
    answer:
      'Check their own website and reviews, ask for live local examples, get a written scope and price, find out who manages your account and confirm reporting and exit terms. Prefer an agency that explains its plan in plain words and talks about enquiries, not just likes and reach.',
  },
  {
    question: 'How much should a digital marketing agency charge?',
    answer:
      'Fees vary widely with scope. Ask for a fixed monthly fee with a clear list of deliverables, with ad spend billed separately on accounts you own. Compare several quotes on the same scope. A very cheap fee often means a template package with little real work behind it.',
  },
  {
    question: 'Should I choose a local agency or a remote one?',
    answer:
      'Local knowledge is helpful, but what matters most is understanding your customers and showing real results. Local agencies can visit in person, while remote agencies may offer specialist skills at a lower price. Judge both on portfolio, clarity and communication.',
  },
  {
    question: 'Is a long contract necessary?',
    answer:
      'Usually not. SEO and ads need consistent months to work, but that is different from a lock-in. A monthly agreement with reasonable notice gives both sides a reason to keep performing. Avoid contracts that make it expensive to leave regardless of results.',
  },
  {
    question: 'What should I do if an agency guarantees first-page rankings?',
    answer:
      'Treat it as a red flag. Nobody controls Google’s rankings, so guarantees usually lead to weak tactics or excuses later. Ask instead what improvements they expect to see, how they will measure them and what they will change if progress stalls.',
  },
  {
    question: 'Who owns the website and ad accounts?',
    answer:
      'You should. The domain, hosting, website, Google Ads account, Meta business portfolio and analytics should be in your business’s name, with the agency given collaborator access. That way you keep your assets and history if the relationship ends.',
  },
];

/* ------------------------------------------------------------------ Post 10 */

const whatsappMarketingContent = `
<p>WhatsApp marketing works for local businesses when customers message you first and you reply quickly. Set up WhatsApp Business properly, complete your profile and catalogue, use labels and quick replies, and send follow-ups only to people who agreed to receive them. Bulk broadcast spam gets your number blocked and reported, which is hard to recover from.</p>

<h2>Why does WhatsApp suit local businesses in India?</h2>

<p>Most of your customers already use WhatsApp every day. It is where they ask for prices, share photos of what they need and confirm appointments. For a local shop, clinic, salon or service business, meeting them there removes friction that a website form or email adds.</p>

<p>It is also personal. A quick, polite reply with a clear answer feels like talking to a helpful person, not a call centre. That is why WhatsApp is often the fastest route from “I saw your post” to a booked job. The catch is that it only works if someone is actually answering and if customers have agreed to hear from you.</p>

<h2>How do you set up WhatsApp Business properly?</h2>

<ol>
<li><strong>Download WhatsApp Business</strong>, the free app for small businesses, and register with your business number. Keep regular WhatsApp for friends and family.</li>
<li><strong>Complete your profile:</strong> business name, logo, category, description, address, opening hours, email and website.</li>
<li><strong>Add a catalogue</strong> with your main products or services, clear photos and prices if you want to show them.</li>
<li><strong>Create quick replies</strong> for the questions you answer all day: prices, timings, location, delivery, booking steps.</li>
<li><strong>Set a greeting and away message</strong> so people know when to expect a reply.</li>
<li><strong>Use labels</strong> such as New enquiry, Quote sent, Booked, Completed and Follow-up to keep chats organised.</li>
<li><strong>Add a second device</strong> if someone else in your team needs to answer from a computer.</li>
</ol>

<p>Then connect WhatsApp to the rest of your marketing: put a WhatsApp button on your <a href="/blog/why-every-local-business-kolkata-needs-website-2026">website</a>, add the link to your <a href="/blog/google-my-business-optimization-rank-1-google-maps">Google Business Profile</a> and social bios, and use it as the destination for <a href="/blog/facebook-ads-local-businesses-complete-guide-beginners">Facebook ads</a>.</p>

<h2>Which WhatsApp marketing tactics actually work?</h2>

<h3>Click-to-WhatsApp ads</h3>
<p>Meta ads with a “Send WhatsApp message” button open a chat straight away instead of sending people to a website. This works well for simple enquiries, consultations and local services. You still pay for clicks, so check that your team can reply quickly before you scale spend.</p>

<h3>A complete catalogue and quick replies</h3>
<p>Customers can browse your catalogue in the chat and get an answer within seconds. Fewer back-and-forth messages means more conversations handled in a day.</p>

<h3>WhatsApp Status</h3>
<p>Status is an underused channel for local businesses. Post a few times a week with new arrivals, work in progress, offers, customer feedback (with permission) and reminders. It keeps your number visible without pushing messages into people’s inboxes.</p>

<h3>QR codes and visible links</h3>
<p>Put your WhatsApp QR code on bills, packaging, shop counters, appointment cards and delivery notes. A small “Questions? Message us” line with a direct link makes it easy for customers to start a conversation.</p>

<h3>Opt-in follow-ups</h3>
<p>After an enquiry or job, ask if it is okay to send occasional updates and offers. Keep a simple list of opted-in numbers and make it easy to stop. Never add people to groups or broadcast lists without permission.</p>

<h3>Review and referral requests</h3>
<p>After a completed job, send a short thank-you message with a direct link to your Google review page. Read our guide to <a href="/blog/how-to-get-more-google-reviews-business-ethically">getting more Google reviews ethically</a> for wording that gets honest reviews without breaking Google’s rules.</p>

<h2>What is the difference between the WhatsApp Business app and the API?</h2>

<table>
<thead><tr><th>Feature</th><th>WhatsApp Business app</th><th>WhatsApp Business Platform (API)</th></tr></thead>
<tbody>
<tr><td>Best for</td><td>Small teams handling chats from one or two phones</td><td>Businesses with larger message volumes, several agents or automated flows</td></tr>
<tr><td>Cost</td><td>Free app with your own number</td><td>Usually billed through a provider and Meta per conversation or message</td></tr>
<tr><td>Multiple agents</td><td>Limited to shared devices</td><td>Many team members on the same number with roles</td></tr>
<tr><td>Automation</td><td>Basic greeting and away messages</td><td>Chatbots, CRM integration, automated follow-up flows</td></tr>
<tr><td>Messaging rules</td><td>Free-form replies once a customer messages you</td><td>Outside the customer service window, approved templates are required</td></tr>
</tbody>
</table>

<p>For most local businesses, start with the free app and get the basics right. Move to the API when chats outgrow one phone or when you need CRM integration and automation. Our case study of <a href="/work/clearcrm">ClearCRM</a> shows how a WhatsApp-based CRM can track a pipeline from first message to invoice.</p>

<h2>What rules and etiquette should you respect?</h2>

<ul>
<li><strong>Ask first.</strong> Only send promotional broadcasts to people who have opted in, and keep a record of where the permission came from.</li>
<li><strong>Identify yourself.</strong> Messages should come from your verified business profile with clear contact details.</li>
<li><strong>Keep it relevant.</strong> A message should be useful to the person receiving it. Nobody wants daily promotions.</li>
<li><strong>Respect timings.</strong> Send business messages during working hours, not late at night.</li>
<li><strong>Make opt-out easy.</strong> If someone asks you to stop, stop immediately and note it.</li>
<li><strong>Protect privacy.</strong> Never add customers to a group where others can see their numbers without agreement.</li>
<li><strong>Check Meta’s policies.</strong> Rules and fees for business messaging change. Review the official <a href="https://business.whatsapp.com/" target="_blank" rel="noopener noreferrer">WhatsApp Business</a> guidance before running large campaigns.</li>
</ul>

<h2>How do you turn chats into sales?</h2>

<p>Reply quickly during business hours and tell people what response time to expect. Answer with a clear price range, next step and a question that moves things forward. Use labels so no enquiry is forgotten, send quotes on the same day if you can, and follow up once or twice politely if there is no reply.</p>

<p>For product businesses, a WhatsApp order can be as simple as sending the catalogue item, confirming address and sharing a payment link. Integrating WhatsApp with your online store keeps orders and updates in one place; our guide to <a href="/blog/ecommerce-india-how-to-start-selling-online-2026">starting an online store in India</a> explains the options.</p>

<h2>What should you measure?</h2>

<p>Track how many conversations you start, how quickly you reply, how many quotes you send and how many turn into paid jobs. Review the figures every week. If you get plenty of messages but few sales, the problem is usually pricing clarity, slow replies or an offer that is not tempting enough, not the channel.</p>

<p>We help local businesses connect their website, Meta ads and WhatsApp follow-up into one simple process. Look at our <a href="/marketing">marketing services</a>, compare project <a href="/services">pricing</a>, or <a href="/contact">book a free 30-minute call</a> to talk it through.</p>

<h2>Frequently asked questions about WhatsApp marketing</h2>

<h3>Is WhatsApp Business free?</h3>
<p>The WhatsApp Business app is free to download and use with your own number. If your business later needs the WhatsApp Business Platform with multiple agents, automation and CRM integrations, the provider and Meta charge fees that vary with message volume and conversation type.</p>

<h3>Can I send promotional messages on WhatsApp?</h3>
<p>Only to people who have agreed to receive them. Ask customers to opt in, keep a record, make it easy to opt out and keep messages occasional and useful. Random broadcasts to numbers that never opted in get reported and can lead to blocks.</p>

<h3>Should I use a broadcast list or a WhatsApp group?</h3>
<p>For one-to-one updates, a broadcast list sends the message privately to each opted-in contact. Groups expose phone numbers to everyone else and feel noisy, so use them only when a group is what members actually signed up for.</p>

<h3>How many people can use WhatsApp Business?</h3>
<p>The free app is designed for small teams, typically sharing one or two devices. Once several people need the same number at once, or you need automation and CRM sync, you should move to the WhatsApp Business Platform through a provider.</p>

<h3>How do I get more WhatsApp enquiries?</h3>
<p>Make messaging you obvious: a WhatsApp button on your website, a linked profile in your Google Business Profile, a QR code at the counter and click-to-WhatsApp ads. Then reply quickly and ask for the details you need to move the conversation to a quote.</p>

<h3>Can WhatsApp replace a website?</h3>
<p>No. WhatsApp is excellent for conversations, but people still check websites to understand services, pricing and credibility, and Google needs pages to rank. Use the website to inform and the chat to convert.</p>
`;

const whatsappMarketingFaqs = [
  {
    question: 'Is WhatsApp Business free?',
    answer:
      'The WhatsApp Business app is free to download and use with your own number. If your business later needs the WhatsApp Business Platform with multiple agents, automation and CRM integrations, the provider and Meta charge fees that vary with message volume and conversation type.',
  },
  {
    question: 'Can I send promotional messages on WhatsApp?',
    answer:
      'Only to people who have agreed to receive them. Ask customers to opt in, keep a record, make it easy to opt out and keep messages occasional and useful. Random broadcasts to numbers that never opted in get reported and can lead to blocks.',
  },
  {
    question: 'Should I use a broadcast list or a WhatsApp group?',
    answer:
      'For one-to-one updates, a broadcast list sends the message privately to each opted-in contact. Groups expose phone numbers to everyone else and feel noisy, so use them only when a group is what members actually signed up for.',
  },
  {
    question: 'How many people can use WhatsApp Business?',
    answer:
      'The free app is designed for small teams, typically sharing one or two devices. Once several people need the same number at once, or you need automation and CRM sync, you should move to the WhatsApp Business Platform through a provider.',
  },
  {
    question: 'How do I get more WhatsApp enquiries?',
    answer:
      'Make messaging you obvious: a WhatsApp button on your website, a linked profile in your Google Business Profile, a QR code at the counter and click-to-WhatsApp ads. Then reply quickly and ask for the details you need to move the conversation to a quote.',
  },
  {
    question: 'Can WhatsApp replace a website?',
    answer:
      'No. WhatsApp is excellent for conversations, but people still check websites to understand services, pricing and credibility, and Google needs pages to rank. Use the website to inform and the chat to convert.',
  },
];

/* ------------------------------------------------------------------ Export */

export const LEGACY_BLOG_POSTS_2: BlogPost[] = [
  {
    id: 'local-seo-small-businesses-simple-guide',
    title: 'SEO for Small Businesses: A Simple Guide That Actually Works',
    slug: 'seo-small-businesses-simple-guide',
    excerpt:
      'A jargon-free guide to local SEO for small businesses: what to fix on your website, Google Business Profile and reviews, and how long it realistically takes.',
    content: seoSmallBusinessContent.trim(),
    date: '2026-10-08T10:00:00.000Z',
    updated: '2027-01-02T09:10:00.000Z',
    coverImage: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=800&h=450&fit=crop',
    category: 'Digital Marketing',
    tags: ['SEO', 'local SEO', 'Google ranking', 'small business', 'search engine optimization'],
    readingTime: 8,
    author: AUTHOR_SHIVAY,
    faqs: seoSmallBusinessFaqs,
  },
  {
    id: 'local-5-signs-business-needs-new-website',
    title: '5 Signs Your Business Needs a New Website (And What to Do About It)',
    slug: '5-signs-business-needs-new-website',
    excerpt:
      'Outdated design, slow mobile pages, dead-end enquiries: five honest signs your website is costing you work, and a practical plan for replacing it.',
    content: newWebsiteSignsContent.trim(),
    date: '2026-10-05T10:00:00.000Z',
    updated: '2027-01-02T09:09:00.000Z',
    coverImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&h=450&fit=crop',
    category: 'Web Development',
    tags: ['website redesign', 'web development', 'business website', 'UX design', 'conversion'],
    readingTime: 7,
    author: AUTHOR_KUSHANKUR,
    faqs: newWebsiteSignsFaqs,
  },
  {
    id: 'local-google-ads-vs-facebook-ads-which-better-business',
    title: 'Google Ads vs Facebook Ads: Which One Is Better for Your Business?',
    slug: 'google-ads-vs-facebook-ads-which-better-business',
    excerpt:
      'Google Ads capture demand while Facebook and Instagram ads create it. Here is how to choose, how the costs really differ and how to split a small budget.',
    content: adsComparisonContent.trim(),
    date: '2026-10-02T10:00:00.000Z',
    updated: '2027-01-02T09:08:00.000Z',
    coverImage: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&h=450&fit=crop',
    category: 'Digital Marketing',
    tags: ['Google Ads', 'Facebook Ads', 'PPC', 'advertising', 'digital marketing'],
    readingTime: 7,
    author: AUTHOR_SHIVAY,
    faqs: adsComparisonFaqs,
  },
  {
    id: 'local-how-to-choose-right-digital-marketing-agency-kolkata',
    title: 'How to Choose the Right Digital Marketing Agency in Kolkata',
    slug: 'how-to-choose-right-digital-marketing-agency-kolkata',
    excerpt:
      'A practical checklist for hiring a digital marketing agency in Kolkata: pricing red flags, reporting, who does the work and the questions worth asking.',
    content: chooseAgencyContent.trim(),
    date: '2026-09-28T10:00:00.000Z',
    updated: '2027-01-02T09:07:00.000Z',
    coverImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=450&fit=crop',
    category: 'Digital Marketing',
    tags: ['digital marketing agency', 'Kolkata', 'how to choose', 'marketing', 'agency'],
    readingTime: 7,
    author: AUTHOR_KUSHANKUR,
    faqs: chooseAgencyFaqs,
  },
  {
    id: 'local-whatsapp-marketing-local-businesses-guide-2026',
    title: 'WhatsApp Marketing for Local Businesses: The Complete 2026 Guide',
    slug: 'whatsapp-marketing-local-businesses-guide-2026',
    excerpt:
      'How local businesses can use WhatsApp Business properly: setup, catalogues, broadcasts, click-to-WhatsApp ads, follow-ups and the permission rules to respect.',
    content: whatsappMarketingContent.trim(),
    date: '2026-09-25T10:00:00.000Z',
    updated: '2027-01-02T09:06:00.000Z',
    coverImage: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800&h=450&fit=crop',
    category: 'Digital Marketing',
    tags: ['WhatsApp marketing', 'WhatsApp Business', 'local marketing', 'messaging', 'India'],
    readingTime: 8,
    author: AUTHOR_SHIVAY,
    faqs: whatsappMarketingFaqs,
  },
];
