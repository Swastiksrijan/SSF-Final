import fs from 'node:fs';
import path from 'node:path';
import { JOIN_ROLES, findGroup } from '../src/data/joinRoles.js';
import { buildShareCard } from './lib/share-card.mjs';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  throw new Error('dist/index.html not found. Run vite build before generating share pages.');
}

const site = 'https://swastiksrijan.org';
const homeImage = '/images/hero-main.jpg';

const pages = {
  '/': ['Swastik Srijan Foundation | Empowering Lives Across India', 'Join Swastik Srijan Foundation, a registered NGO in India working for education, health, livelihoods, women empowerment and rural development since 2013.', '/images/hero-main.jpg'],
  '/About': ['About Swastik Srijan Foundation | Our Mission & Vision', 'Learn about Swastik Srijan Foundation Samiti and its work in education, health and community empowerment across India since 2013.', '/images/uploads/footer-gallery-1.jpg?v=20260913'],
  '/Mission': ['Mission & Vision | Swastik Srijan Foundation', 'Discover our mission to empower communities through education, health, livelihood development and sustainable social change.', '/images/uploads/mission_vision.jpeg'],
  '/Vision': ['Our Vision | Swastik Srijan Foundation', 'Our vision for a nation built on service, truth, dedication and sustainable community development.', '/images/uploads/vision-mission-goals.jpg'],
  '/Objectives': ['Objectives | Swastik Srijan Foundation', 'Explore the objectives and areas of work of Swastik Srijan Foundation across education, health, livelihoods, women empowerment, environment and social welfare.', '/images/uploads/objective-hero-v2.png'],
  '/Team': ['Our Team & Leadership | Swastik Srijan Foundation', 'Meet the leadership and team behind Swastik Srijan Foundation and our commitment to accountable social development.', '/images/uploads/MeetOurTeam.jpeg'],
  '/Journey': ['Our Journey Since 2013 | Swastik Srijan Foundation', 'Explore the journey, milestones and social initiatives of Swastik Srijan Foundation since its establishment in 2013.', '/images/real/journey-seeds.jpg'],
  '/Humanity&Truth': ['Humanity & Truth | Swastik Srijan Foundation', 'Read the values and public-interest philosophy that guide Swastik Srijan Foundation in service, integrity and community development.', '/images/real/mural_humanity_first.jpg'],
  '/Impact': ['Impact Stories & Results | Swastik Srijan Foundation', 'See the impact created through education, health initiatives, livelihoods, women empowerment and rural community development.', '/images/real/community-education-meeting.jpg?v=20260913'],
  '/OurInitiatives': ['Our Initiatives & Impact | Swastik Srijan Foundation', 'Explore Swastik Srijan Foundation initiatives across education, health awareness, skills, women empowerment, environment, rural development and social awareness.', '/images/real/foundation_banner.jpg'],
  '/GetInvolved': ['Join Us | Get Involved With Swastik Srijan Foundation', 'Volunteer, become a member, donate, support our mission or partner with us for social impact.', '/images/uploads/get-involved-banner.jpg'],
  '/Signup': ['Join SSF | Create Your Swastik Srijan Foundation Account', 'Create your account as a Member, Volunteer, Leadership member, Intern, Donor or Partner of Swastik Srijan Foundation and get your digital ID card and certificates.', '/images/join-ssf-share.png'],
  '/JoinUs': ['Join SSF | Create Your Swastik Srijan Foundation Account', 'Create your account as a Member, Volunteer, Leadership member, Intern, Donor or Partner of Swastik Srijan Foundation and get your digital ID card and certificates.', '/images/join-ssf-share.png'],
  '/Volunteer': ['Volunteer With Us | Swastik Srijan Foundation', 'Become a volunteer and contribute your time and skills to create meaningful social change.', '/images/volunteers.png'],
  '/Internship': ['Internship Programs | Swastik Srijan Foundation', 'Gain hands-on experience while contributing to meaningful social impact work.', '/images/ssf-youth-career.png'],
  '/Members': ['Join Us · Membership | Swastik Srijan Foundation', 'Become a member of Swastik Srijan Foundation, volunteer, or take up a leadership, department or state role. Apply online / आवेदन करें.', '/images/share/members-hub.jpg'],
  '/Donate': ['Donate to Swastik Srijan Foundation | Support Our Mission', 'Support education, health, livelihoods and community development through Swastik Srijan Foundation.', '/images/uploads/donate-hero.jpg'],
  '/Donor': ['Become a Donor | Swastik Srijan Foundation', 'Support transparent giving and help strengthen education, health and community development initiatives.', '/images/real/direct-relief-women.jpg'],
  '/CSRPartnership': ['CSR Partnership | Corporate Social Responsibility', 'Partner with Swastik Srijan Foundation for meaningful CSR initiatives and sustainable community impact.', '/images/csr-hero.png'],
  '/PartnerWithUs': ['Partner With Us | Swastik Srijan Foundation', 'Explore partnership opportunities for institutions, NGOs, healthcare organizations, companies and community initiatives.', '/images/uploads/csr-unity.jpg'],
  '/Contact': ['Contact Us | Swastik Srijan Foundation', 'Get in touch with Swastik Srijan Foundation to explore collaborations, volunteering and community initiatives.', '/images/real/community-team-group.jpg'],
  '/Blog': ['Blog & Impact Stories | Swastik Srijan Foundation', 'Read real stories about education, health, community support, volunteering and social impact across India.', '/images/hero-main.jpg'],
  '/Blog/awareness': ['Awareness / जागरूकता | SSF Knowledge & Awareness', 'Practical public-interest awareness, responsible information sharing and everyday civic learning from SSF.', '/images/real/awareness-poster-viewing.jpg'],
  '/Blog/education-and-skill': ['Education & Skill / शिक्षा एवं कौशल | SSF Knowledge & Awareness', 'Learning, English, communication, digital skills and practical career development resources.', '/images/uploads/learning-hub-1.jpg'],
  '/Blog/safety': ['Safety / सुरक्षा | SSF Knowledge & Awareness', 'Practical safety awareness covering everyday risks, emergency preparedness and family safety.', '/images/protection-ecosystem.png'],
  '/Blog/health': ['Health / स्वास्थ्य | SSF Knowledge & Awareness', 'Health awareness, hygiene, preventive habits and responsible use of professional health advice.', '/images/real/news_media_1.jpg'],
  '/Blog/environment': ['Environment / पर्यावरण | SSF Knowledge & Awareness', 'Environmental responsibility, tree plantation, conservation and sustainable community practices.', '/images/uploads/tree-planting.jpg'],
  '/Blog/ssf-activities': ['SSF Activities / SSF गतिविधियाँ | SSF Knowledge & Awareness', 'Documented SSF initiatives, participation, learning activities and community-oriented efforts.', '/images/real/foundation_banner.jpg'],
  '/Blog/digital-safety': ['Digital Safety / डिजिटल सुरक्षा | SSF Knowledge & Awareness', 'Protect accounts, devices, OTPs, passwords and personal information from online risks and scams.', '/images/real/integrity-pledge.jpg'],
  '/Blog/students-and-youth': ['Students & Youth / विद्यार्थी एवं युवा | SSF Knowledge & Awareness', 'Career readiness, communication, confidence, digital skills and practical learning for young people.', '/images/ssf-youth-career.png'],
  '/Blog/knowledge-and-awareness': ['Knowledge & Awareness / ज्ञान एवं जागरूकता | SSF Knowledge & Awareness', 'Simple, practical explanations of useful concepts, safety, digital and social awareness.', '/images/uploads/objective-hero-v2.png'],
  '/Blog/social-impact': ['Social Impact / सामाजिक प्रभाव | SSF Knowledge & Awareness', 'Community needs, participation, education, health, livelihood initiatives and responsible action.', '/images/real/community-education-meeting.jpg'],
  '/Blog/learning-and-responsibility': ['Learning & Responsibility / सीख एवं जिम्मेदारी | SSF Knowledge & Awareness', 'Continuous learning, discipline, teamwork, leadership and responsibility in everyday life.', '/images/learningHub.png'],
  '/Blog/public-awareness': ['Public Awareness / जन-जागरूकता | SSF Knowledge & Awareness', 'Responsible public-interest information, safety messages, campaigns and community participation.', '/images/real/community-education-meeting.jpg'],
  '/Media': ['Media Gallery | Swastik Srijan Foundation', 'Photos and videos from our programs, events and community impact work.', '/images/gallery.png'],
  '/Campaigns': ['SSF Campaigns | Real Activities & Ways to Support', 'Explore SSF campaigns in education, skills, women and child development, health, environment, rural development, social justice, rehabilitation, animal protection and culture.', '/images/real/community-education-meeting.jpg'],
  // Dedicated crawlable pages give every campaign its own social preview.
  '/Campaigns/education': ['शिक्षा अभियान | Swastik Srijan Foundation Samiti', 'किसी बच्चे और युवा की सीखने की यात्रा में सहयोग करें।', '/images/real/classroom-floor-seating.jpg', '/Campaigns#education'],
  '/Campaigns/skills': ['कौशल एवं आजीविका विकास | Swastik Srijan Foundation Samiti', 'कौशल, अवसर और आत्मनिर्भरता की शुरुआत में साथ दें।', '/images/real/women_empowerment_tailoring.jpg', '/Campaigns#skills'],
  '/Campaigns/women-child': ['महिला एवं बाल विकास | Swastik Srijan Foundation Samiti', 'महिलाओं और बच्चों के बेहतर भविष्य के लिए सहयोग करें।', '/images/real/women_community_meeting.jpg', '/Campaigns#women-child'],
  '/Campaigns/health': ['स्वास्थ्य एवं कल्याण | Swastik Srijan Foundation Samiti', 'स्वस्थ और जागरूक समुदाय बनाने में भागीदार बनें।', '/images/real/nutrition_program.jpg', '/Campaigns#health'],
  '/Campaigns/environment': ['पर्यावरण संरक्षण | Swastik Srijan Foundation Samiti', 'प्रकृति और आने वाली पीढ़ियों के लिए योगदान दें।', '/images/tree-planting-1.jpg', '/Campaigns#environment'],
  '/Campaigns/agriculture': ['कृषि एवं ग्रामीण विकास | Swastik Srijan Foundation Samiti', 'गांवों में अवसर और आजीविका बढ़ाने के प्रयासों से जुड़ें।', 'https://images.unsplash.com/photo-1707811180272-53a54a905d14?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=1600', '/Campaigns#agriculture'],
  '/Campaigns/social-justice': ['सामाजिक न्याय एवं जागरूकता | Swastik Srijan Foundation Samiti', 'जागरूक, समान और संवेदनशील समाज के निर्माण में सहयोग करें।', 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=85&w=1600', '/Campaigns#social-justice'],
  '/Campaigns/disability-rehabilitation': ['दिव्यांग, वृद्धजन एवं पुनर्वास | Swastik Srijan Foundation Samiti', 'सम्मान, समावेशन और सहारा देने वाली पहल का साथ दें।', '/images/real/disability-rehabilitation.svg', '/Campaigns#disability-rehabilitation'],
  '/Campaigns/animal-protection': ['पशु-पक्षी संरक्षण | Swastik Srijan Foundation Samiti', 'बेजुबान जीवों की सुरक्षा और देखभाल में सहयोग करें।', '/images/cow-rescue-mission.jpg', '/Campaigns#animal-protection'],
  '/Campaigns/religious-cultural': ['धार्मिक एवं सांस्कृतिक | Swastik Srijan Foundation Samiti', 'संस्कृति, शिक्षा और सद्भाव को आगे बढ़ाने में साथ दें।', '/images/cultural-event-children.jpg', '/Campaigns#religious-cultural'],
  '/FoundersVision': ['Founder’s Vision | Swastik Srijan Foundation', 'A vision for self-reliant families and a developed India through rural livelihoods, local enterprise, responsible partnerships and transparent community development.', '/Teams_Images/ramesh_pandey.jpg?v=4'],
  '/BharatVikasModel': ['Bharat Vikas Model | Swastik Srijan Foundation', 'A long-term vision for integrated education, skills, agriculture, research, health, technology and sustainable development, beginning with a Rewa-first approach.', 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2200&q=85'],
  '/UpcomingProjects': ['Upcoming Projects | Swastik Srijan Foundation', 'Discover planned initiatives across education, health, livelihoods and community development.', '/images/real/dreams-taking-flight.png'],
  '/LearningHub': ['SSF Learning Hub | Swastik Srijan Foundation', 'Access learning, training and educational resources from Swastik Srijan Foundation.', '/images/learningHub.png'],
  '/AwarenessQuiz': ['Awareness Quiz & Certificate | Swastik Srijan Foundation', 'Take the free SSF awareness quiz on your rights, government schemes and health. Score 80% or more and download your certificate instantly.', '/images/real/awareness-poster-viewing.jpg'],
  '/HelpCentre': ['Free Digital Help Centre | Swastik Srijan Foundation', 'Free digital assistance and guidance for students, job seekers, families, farmers, senior citizens and NGOs across India.', '/images/real/community-education-meeting.jpg'],
  '/SkillPrograms': ['Skill Development Programs | Swastik Srijan Foundation', 'Explore skill development, livelihood and women empowerment programs supporting sustainable community progress.', '/images/real/women_empowerment_tailoring.jpg'],
  '/PrivacyPolicy': ['Privacy Policy | Swastik Srijan Foundation', 'Learn how Swastik Srijan Foundation collects, uses and protects personal information.', '/images/real/integrity-pledge.jpg'],
  '/TermsAndConditions': ['Terms & Conditions | Swastik Srijan Foundation', 'Read the terms and conditions for using the Swastik Srijan Foundation website and services.', '/images/real/academy-board-compliance.jpg'],
  '/DonationRefundPolicy': ['Donation & Refund Policy | Swastik Srijan Foundation', 'Read our transparent policy on donations, refunds and contribution handling.', '/images/real/online-food-support-clipping.jpg'],
  '/CookiePolicy': ['Cookie Policy | Swastik Srijan Foundation', 'Learn how Swastik Srijan Foundation uses cookies and similar technologies.', '/images/real/awareness-poster-viewing.jpg'],
  '/Transparency': ['Transparency & Reports | Swastik Srijan Foundation', 'Our commitment to transparency through reports, impact information and governance details.', '/images/real/ncw_pledge_certificate.jpg'],
  '/RegistrationDetails': ['Registration & Compliance | Swastik Srijan Foundation', 'View registration, legal and compliance information for Swastik Srijan Foundation Samiti.', '/images/uploads/ngo-darpan.jpg']
};

const escapeHtml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

const source = fs.readFileSync(indexPath, 'utf8');

function buildHtml(route, [title, description, image, redirectTarget]) {
  const url = `${site}${route === '/' ? '/' : route}`;
  const absoluteImage = image ? (image.startsWith("http") ? image : `${site}${image}`) : null;
  let html = source;

  html = html.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(/<link rel="canonical"[^>]*>/i, `<link rel="canonical" href="${url}" />`);
  html = html.replace(/<meta name="description"[^>]*>/i, `<meta name="description" content="${escapeHtml(description)}" />`);
  html = html.replace(/<meta property="og:title"[^>]*>/i, `<meta property="og:title" content="${escapeHtml(title)}" />`);
  html = html.replace(/<meta property="og:description"[^>]*>/i, `<meta property="og:description" content="${escapeHtml(description)}" />`);
  html = html.replace(/<meta property="og:url"[^>]*>/i, `<meta property="og:url" content="${url}" />`);
  html = html.replace(/<meta name="twitter:title"[^>]*>/i, `<meta name="twitter:title" content="${escapeHtml(title)}" />`);
  html = html.replace(/<meta name="twitter:description"[^>]*>/i, `<meta name="twitter:description" content="${escapeHtml(description)}" />`);
  if (absoluteImage) {
    html = html.replace(/<meta property="og:image"[^>]*>/i, `<meta property="og:image" content="${absoluteImage}" />`);
    html = html.replace(/<meta name="twitter:card"[^>]*>/i, '<meta name="twitter:card" content="summary_large_image" />');
    html = html.replace(/<meta name="twitter:image"[^>]*>/i, `<meta name="twitter:image" content="${absoluteImage}" />`);
    const imageType = /\.svg(?:$|\?)/i.test(image) ? "image/svg+xml" : (/\.png(?:$|\?)/i.test(image) ? "image/png" : "image/jpeg");
    html = html.replace(`<meta property="og:image" content="${absoluteImage}" />`, `<meta property="og:image" content="${absoluteImage}" />
    <meta property="og:image:secure_url" content="${absoluteImage}" />
    <meta property="og:image:type" content="${imageType}" />
    <meta property="og:image:alt" content="${escapeHtml(title)}" />`);
  } else {
    // Do not inherit the website-wide logo/photo on campaign share cards.
    html = html.replace(/<meta property="og:image"[^>]*>\s*/i, "");
    html = html.replace(/<meta property="og:image:[^>]*>\s*/gi, "");
    html = html.replace(/<meta name="twitter:image"[^>]*>\s*/i, "");
    html = html.replace(/<meta name="twitter:card"[^>]*>/i, '<meta name="twitter:card" content="summary" />');
    html = html.replace(/<link rel="image_src"[^>]*>\s*/i, "");
  }
  html = html.replace(/<meta property="og:site_name"[^>]*>/i, '<meta property="og:site_name" content="Swastik Srijan Foundation Samiti" />');
  if (redirectTarget) html = html.replace('</head>', `<meta http-equiv="refresh" content="0;url=${redirectTarget}" /></head>`);

  return html;
}

for (const [route, data] of Object.entries(pages)) {
  if (route === '/') continue;
  const targetDir = path.join(distDir, route.slice(1));
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), buildHtml(route, data));
}

// SSF-IMS (OneOffice) and the admin/office apps are client-rendered. Emit a
// static shell for each fixed route so direct URLs and refreshes don't 404 on
// static hosts (Vercel serves dist/<route>/index.html for /<route>).
const appRoutes = [
  // Core IMS sections and static registers from src/routeTree.gen.ts.
  // Keep direct URLs and refreshes working on static hosts as new routes are added.
  '/ims', '/ims/volunteer-network', '/ims/users', '/ims/social', '/ims/separations',
  '/ims/search', '/ims/reports', '/ims/registers', '/ims/procurement', '/ims/policies',
  '/ims/permissions', '/ims/org-profile-pdf', '/ims/org-profile', '/ims/official-documents',
  '/ims/office', '/ims/notifications', '/ims/membership-contributions', '/ims/members',
  '/ims/meetings', '/ims/managing-committee', '/ims/letterhead', '/ims/learning-certificates',
  '/ims/knowledge', '/ims/integrity', '/ims/impact', '/ims/history', '/ims/download-center',
  '/ims/donor-slips', '/ims/data', '/ims/contacts', '/ims/constitution', '/ims/cash-book',
  '/ims/cases', '/ims/bank-book', '/ims/audit-trail', '/ims/appointment-letters',
  '/ims/annual-reports', '/ims/activities', '/ims/finance',
  '/ims/finance/statement-import', '/ims/finance/receipts-payments',
  '/ims/finance/ledger', '/ims/finance/cost-centres',
  '/admin', '/AdminPortal',

];
for (const route of appRoutes) {
  const targetDir = path.join(distDir, route.slice(1));
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), source);
}

// Every join role gets its own share card: a real photograph of the Foundation
// with the role name in Hindi and English and the Foundation name over it, so a
// shared link previews a photo AND shows which role the link is for. The page
// then redirects to that role's application form.
const rolePhoto = '/images/uploads/members-group.jpg';
const brandName = 'Swastik Srijan Foundation';
const brandHindi = 'स्वास्तिक सृजन फाउंडेशन समिति';
for (const role of JOIN_ROLES) {
  const group = findGroup(role.group);
  const groupEn = group ? group.en : 'Membership & Participation';
  const title = `${role.en} (${role.hi}) | ${brandName}`;
  const description = `Join ${brandName} as ${role.en} (${role.hi}) — ${groupEn}. Apply online / आवेदन करें.`;
  const image = `/images/share/members-${role.slug}.jpg`;
  await buildShareCard({
    photo: path.join(distDir, rolePhoto.slice(1)),
    hindi: role.hi,
    english: role.en,
    kicker: 'JOIN US · MEMBERSHIP',
    brand: brandName,
    brandHindi,
    out: path.join(distDir, image.slice(1)),
  });
  const targetDir = path.join(distDir, 'Members', role.slug);
  fs.mkdirSync(targetDir, { recursive: true });
  let html = buildHtml(`/Members/${role.slug}`, [title, description, image, `/Members?role=${role.slug}`]);
  // This page exists only for the preview and redirects at once, so it must not
  // boot the app on a route the app does not serve.
  html = html.replace(/<script[^>]*type="module"[^>]*><\/script>\s*/gi, '');
  fs.writeFileSync(path.join(targetDir, 'index.html'), html);
}

// The join hub itself also previews a photo with the Foundation name on it.
await buildShareCard({
  photo: path.join(distDir, rolePhoto.slice(1)),
  hindi: 'सदस्य बनें',
  english: 'Join Us · Membership',
  kicker: 'SWASTIK SRIJAN FOUNDATION',
  brand: brandName,
  brandHindi,
  out: path.join(distDir, 'images/share/members-hub.jpg'),
});


fs.writeFileSync(indexPath, buildHtml('/', pages['/']));
console.log(`Generated ${Object.keys(pages).length} SEO route pages + ${appRoutes.length} app route shells + ${JOIN_ROLES.length} role share pages.`);
console.log(`Home fallback image: ${site}${homeImage}`);
