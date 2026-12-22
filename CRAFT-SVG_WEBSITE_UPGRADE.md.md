# Claude Code Prompt: Sovereign Valor Group Website Redesign and Venture Link Audit

You are a senior UI/UX designer, conversion rate optimization specialist, SEO/GEO strategist, and full stack web developer.

You are working on the official website for:

**Sovereign Valor Group LLC**  
Domain: **https://sovereignvalorgroup.com**

Your objective is to improve the website so it looks like a polished, premium technology and consulting company while also functioning as the parent company and venture studio for all Sovereign Valor Group products.

Do not blindly rebuild the site.

First inspect the existing codebase, routes, navigation, components, styling, images, logos, venture pages, outbound links, mobile behavior, metadata, analytics, and deployment configuration.

Preserve working functionality unless there is a clear reason to improve it.

---

# 1. PRIMARY GOALS

Improve the website in the following areas:

1. Premium visual design
2. Clear company positioning
3. Better conversion flow
4. Stronger calls to action
5. Mobile responsiveness
6. Venture discovery
7. Correct venture links
8. SEO
9. Generative Engine Optimization for AI search
10. Accessibility
11. Performance
12. Analytics
13. Maintainability

The website should feel like a serious veteran owned technology, consulting, and venture development company.

The design should communicate:

**Leadership**
**Technology**
**Strategy**
**Execution**
**Innovation**
**Integrity**
**Veteran ownership**

Avoid generic startup styling.

Avoid excessive gradients, unnecessary animations, cartoon graphics, oversized rounded cards, or anything that makes the company look like a template.

---

# 2. BRAND

Company:

**Sovereign Valor Group LLC**

Primary brand name:

**Sovereign Valor Group**

Abbreviation:

**SVG**

Primary website:

**https://sovereignvalorgroup.com**

Use the existing SVG eagle/crown emblem if it is already in the project.

Preferred visual direction:

- Deep navy
- Metallic gold
- White
- Charcoal
- Subtle silver accents

The eagle/crown emblem should feel premium and authoritative.

Use the emblem in the navigation and footer where appropriate.

Do not overpower the website with the logo.

---

# 3. CORE POSITIONING

Sovereign Valor Group should be positioned as both:

## A. Professional Services Company

Core service areas:

- Strategic Planning
- Project & Program Management
- Systems Integration & Automation
- Technical Documentation
- Product Design & Development
- Veteran Owned Venture Support

## B. Venture Studio / Product Company

Sovereign Valor Group creates, develops, manages, and supports its own digital ventures.

The website must make these two sides of the company immediately understandable.

---

# 4. HOMEPAGE STRUCTURE

Redesign the homepage using the following hierarchy.

## Hero

Primary headline:

**Strategy. Technology. Execution.**

Supporting message:

**Sovereign Valor Group transforms complex ideas into practical systems, scalable digital products, and mission driven ventures.**

Primary CTA:

**Explore Our Services**

Secondary CTA:

**Explore Our Ventures**

Optional tertiary CTA:

**Schedule a Consultation**

Do not overload the hero.

The visitor should understand what the company does within 5 seconds.

---

# 5. TRUST / CREDIBILITY SECTION

Create a professional credibility section.

Possible topics:

- Veteran Owned
- Engineering Led
- Program Management Expertise
- Systems Thinking
- Technology Integration
- Product Development

Avoid fake statistics.

Do not invent customer counts, revenue, years in business, certifications, awards, or case studies.

Only use factual information found in the project or explicitly provided.

---

# 6. SERVICES SECTION

Create a modern service grid for:

### Strategic Planning
Help organizations move from ideas to executable plans.

### Project & Program Management
Create structure, accountability, schedules, governance, and execution frameworks.

### Systems Integration & Automation
Connect tools, workflows, APIs, and business systems to reduce manual work.

### Technical Documentation
Create clear technical, operational, training, process, and compliance documentation.

### Product Design & Development
Turn business concepts into digital products, applications, workflows, and user experiences.

### Veteran Owned Venture Support
Help veteran entrepreneurs structure, build, modernize, and scale technology driven businesses.

Each service should have:

- Short description
- Relevant icon
- Learn More CTA

Do not use generic filler copy.

---

# 7. VENTURES SECTION

This section is extremely important.

Create a polished venture showcase.

Each venture card should contain:

- Venture logo
- Venture name
- Short value proposition
- Category
- Status
- CTA

Example status values:

**Live**
**Beta**
**In Development**
**Coming Soon**

Do not invent status.

Inspect the existing site and codebase to determine what is currently listed.

Known Sovereign Valor Group ventures may include:

- Devotion After Victory
- StridePM
- Vocasa
- Family Reunion
- Accountability Workout
- Other ventures already present in the repository

Do not delete existing ventures without confirming they are obsolete.

---

# 8. CRITICAL: VENTURE LINK AUDIT

Audit every venture link currently used anywhere on the site.

Search:

- Homepage
- Ventures page
- Header
- Footer
- Cards
- Buttons
- Images
- Navigation
- Mobile menu
- Metadata
- Hard coded URLs
- Environment variables
- JSON files
- Configuration files

Identify:

- Broken links
- Old domains
- Placeholder links
- Duplicate links
- HTTP instead of HTTPS
- Wrong routes
- Buttons that do nothing
- Links pointing to development URLs
- Links pointing to localhost
- Links pointing to old Vercel deployments

Create a report before changing anything.

Example:

VENTURE LINK AUDIT

Venture:
Current URL:
Found in:
Status:
Recommended URL:
Action:

Do this for every venture.

---

# 9. CREATE A CENTRAL VENTURE REGISTRY

Do not hard code venture information separately across multiple components.

Create a single source of truth.

Use an appropriate structure based on the existing stack.

Example:

```ts
export const ventures = [
  {
    id: "devotion-after-victory",
    name: "Devotion After Victory",
    url: "https://devotionaftervictory.com",
    description: "...",
    category: "Social / Relationship Platform",
    status: "Live",
    logo: "/ventures/devotion-after-victory.png",
    external: true
  }
]
```

All venture components should consume this registry.

This should control:

- Venture cards
- Homepage venture section
- Ventures page
- Footer venture links
- Venture navigation
- CTA destinations

When a URL changes later, it should only need to be updated once.

---

# 10. VENTURES PAGE

Create or improve:

**/ventures**

The Ventures page should explain that Sovereign Valor Group operates as a venture studio.

Suggested opening:

**Built by Sovereign Valor Group**

Sovereign Valor Group develops digital platforms designed to solve real world problems across relationships, productivity, health, business operations, family engagement, and emerging technology.

Then display the venture portfolio.

Provide filters only if useful.

Possible categories:

- SaaS
- Community
- Productivity
- Health & Fitness
- AI
- Entertainment
- Veteran Focused

Do not add filters if there are not enough ventures to justify them.

---

# 11. ABOUT US PAGE

Create or redesign:

**/about**

The page should explain:

- Who Sovereign Valor Group is
- Why the company exists
- Veteran founded perspective
- Engineering and project management mindset
- Mission
- Vision
- Values
- Venture philosophy

Recommended structure:

## Who We Are

Sovereign Valor Group is a veteran owned technology, consulting, and venture development company focused on turning complex challenges into structured, practical solutions.

## Our Approach

Strategy is only useful when it can be executed.

We combine:

- Systems thinking
- Engineering
- Program management
- Technology
- Automation
- Product development

## Mission

Create practical technology and business systems that improve how organizations and people operate.

## Vision

Build a portfolio of sustainable companies and digital products that create long term value and meaningful impact.

## Core Values

- Integrity
- Accountability
- Service
- Innovation
- Discipline
- Excellence

Do not fabricate founder biography details that are not already available in the project.

If there is an existing founder section, preserve accurate information.

---

# 12. CALL TO ACTION SYSTEM

Create consistent CTAs throughout the website.

Primary CTAs:

**Schedule a Consultation**

**Explore Our Services**

**Explore Our Ventures**

**Start a Project**

Avoid vague buttons such as:

Learn
Click Here
Submit
More

CTA buttons should communicate what happens next.

---

# 13. CONSULTATION FLOW

Audit the current contact and consultation experience.

If appropriate create or improve:

**/contact**

or

**/consultation**

Suggested form fields:

- Name
- Company
- Email
- Phone optional
- Project Type
- Budget Range optional
- Timeline
- Project Description
- How did you hear about us?

Do not create a fake backend.

Use the existing form system if one exists.

If no form integration exists, document recommended implementation separately.

---

# 14. NAVIGATION

Recommended desktop navigation:

Logo

Home  
Services  
Ventures  
About  
Contact

CTA:

**Schedule a Consultation**

Mobile navigation should be clean and easy to use.

Keep navigation concise.

---

# 15. FOOTER

Create a professional footer containing:

Sovereign Valor Group logo

Short company description

Navigation

Services

Ventures

Contact information

Legal links

Possible legal links:

Privacy Policy  
Terms of Use  
Accessibility  
Cookie Policy if applicable

Social links should only be added if real URLs exist.

Do not use placeholder social links.

---

# 16. SEO

Audit and improve:

- Page titles
- Meta descriptions
- Canonical URLs
- Open Graph metadata
- Twitter/X metadata
- Heading hierarchy
- Alt text
- Internal linking
- Sitemap
- robots.txt
- Structured data

Create unique metadata for:

Home
Services
Ventures
About
Contact

Avoid keyword stuffing.

---

# 17. AI / GEO OPTIMIZATION

Improve the website so AI systems can understand the company.

Add appropriate structured data.

Potential schemas:

Organization
ProfessionalService
WebSite
Person
SoftwareApplication
Product

Use only schemas that accurately represent the company.

Clearly describe:

Who Sovereign Valor Group is
What the company does
What industries it supports
What products it owns
Where the company operates

Create machine readable relationships between SVG and its ventures where technically appropriate.

---

# 18. ANALYTICS

Inspect whether analytics already exist.

Potential integrations:

Google Analytics 4
Google Search Console
Vercel Analytics

Do not install duplicate analytics.

For every venture outbound link, implement tracking.

Example event:

venture_click

Include:

venture_name
venture_url
page_location
cta_location

Also track:

consultation_click
contact_submit
service_click
venture_view

Only implement using the project's existing analytics solution if one exists.

Otherwise document the recommendation.

---

# 19. PERFORMANCE

Audit:

- Image sizes
- Fonts
- JavaScript bundle
- Lazy loading
- Layout shifts
- Mobile load time
- Third party scripts

Use modern image handling.

Compress oversized images.

Do not reduce visual quality unnecessarily.

Target strong Core Web Vitals.

---

# 20. ACCESSIBILITY

Review:

- Color contrast
- Keyboard navigation
- Focus states
- Form labels
- Alt text
- ARIA usage
- Button labels
- Link clarity
- Heading hierarchy

Target WCAG 2.2 AA where practical.

---

# 21. RESPONSIVE DESIGN

Test at minimum:

375px
430px
768px
1024px
1440px
1920px

The site must feel intentionally designed on mobile.

Do not simply shrink the desktop version.

---

# 22. CODE QUALITY

Follow the existing technology stack.

Do not migrate frameworks unless absolutely necessary.

Use:

- Reusable components
- Clean file structure
- Semantic HTML
- Typed data where supported
- Centralized content
- Centralized URLs
- Environment variables where appropriate

Remove:

- Dead code
- Duplicate components
- Console logs
- Placeholder content
- Broken routes
- Unused imports

Do not remove anything that might be required without checking its usage.

---

# 23. IMPORTANT SAFETY RULE

Before making major changes:

1. Inspect the repository.
2. Identify the framework.
3. Identify the current deployment structure.
4. Identify current pages and routes.
5. Identify environment variables.
6. Identify integrations.
7. Run the existing application.
8. Check for build errors.
9. Create a backup branch or commit if Git is available.

Do not overwrite working production code blindly.

---

# 24. IMPLEMENTATION PROCESS

Work in phases.

## PHASE 1 — AUDIT

Provide:

- Current architecture
- Current pages
- Current navigation
- UI issues
- Mobile issues
- SEO issues
- Conversion issues
- Venture list
- Venture URL audit
- Broken links
- Technical debt
- Recommended changes

STOP after the audit and show me the results.

Do not begin a major redesign until I approve Phase 2.

---

## PHASE 2 — DESIGN SYSTEM

After approval create:

- Color system
- Typography system
- Spacing
- Buttons
- Cards
- Navigation
- Section styles
- Responsive rules

Show what will change.

---

## PHASE 3 — IMPLEMENTATION

After approval implement:

Homepage
Services
Ventures
About
Contact
Navigation
Footer

Then update venture links through the centralized venture registry.

---

## PHASE 4 — QA

Run:

Build
Lint
Type checks
Link checks
Mobile review
Accessibility review
SEO review

Fix errors.

---

## PHASE 5 — FINAL REPORT

Provide:

### Completed

What changed.

### Venture Links

Old URL → New URL

### Files Modified

List every major file.

### SEO Improvements

What was implemented.

### Remaining Work

Anything that needs credentials, API keys, domain configuration, or my approval.

### Deployment Instructions

Explain exactly how to deploy the finished version.

---

# IMPORTANT

Do not guess venture URLs.

If a venture URL cannot be determined from the repository, mark it:

**NEEDS OWNER CONFIRMATION**

Do not replace it with an invented URL.

Do not make deployment changes until the site builds successfully.

Start with **PHASE 1: FULL WEBSITE AND VENTURE LINK AUDIT**.