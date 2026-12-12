# AI Usage Log

## AI Assistant
U-M GPT

## Initial Prompt
You are assisting me with building a personal portfolio website for my SWE 380 software engineering course.

## Project Context
- Name: Max Balcer
- Role: Computer Science Student
- University: University of Michigan-Flint
- Purpose: Showcase my academic projects and technical skills to potential employers and internship recruiters.
- Starter template: https://github.com/codewithsadee/vcard-personal-portfolio
- Existing technologies: HTML, CSS, and JavaScript.

## Projects
- League Manager: A C++ application for managing sports teams, schedules, scores, and rankings.
- Minimum Spanning Tree: A C++ implementation of Prim's algorithm.
- Agent Skills Research Project: A collaborative research project analyzing AI agent skills, including my contribution to tool reference evaluation and automated testing.

## Acceptance Criteria
1. Display my name, professional role, and university.
2. Display at least three academic projects with descriptions.
3. All navigation buttons lead to their intended sections.
4. The website remains readable and functional on mobile devices.
5. Remove all template placeholder names, contact information, and irrelevant images.

## Technical Constraints
- Changes should be limited to HTML, CSS, JavaScript, and necessary content files.
- Preserve the existing website design and layout.
- Do not add a backend, database, login system, or analytics.
- Preserve the original license and attribution.
- Do not invent personal information, experience, or technical skills.
- Maintain accessibility, keyboard navigation, readable contrast, and meaningful image alternative text.
- Do not expose private information.

## Requested Response
Before implementing anything, provide:
1. A file-by-file implementation plan.
2. Any assumptions and potential risks.
3. A proposed testing checklist.
4. Any questions that must be answered before implementation.

Keep the implementation simple and manageable. Do not modify or generate replacement code until I have reviewed and approved the plan.

## AI Response
1. File-by-file implementation planI’ll keep the existing visual design and make targeted content and navigation changes—not rebuild the site.Scope note: No repository or web connector is available in this conversation, so I haven’t inspected the template. The paths below are expected locations and will need to be confirmed against your project files before implementation.index.htmlSet the page title and metadata to identify Max Balcer’s portfolio without adding unsupported claims.Replace template identity content with:Name: Max BalcerRole: Computer Science StudentUniversity: University of Michigan-FlintInclude three project entries using only the information you supplied:League Manager: A C++ application for managing sports teams, schedules, scores, and rankings.Minimum Spanning Tree: A C++ implementation of Prim’s algorithm.Agent Skills Research Project: A collaborative research project analyzing AI agent skills, including your contribution to tool reference evaluation and automated testing.List C++ as a supported technical skill. Do not claim HTML, CSS, or JavaScript proficiency merely because the website uses them.Retain relevant template sections and their existing presentation. Remove unsupported content such as sample employment history, testimonials, blog posts, and personal details.Remove placeholder contact details and any contact form that cannot work without a backend. Include contact or project links only if you provide approved public destinations.Ensure remaining navigation buttons correspond to actual sections.Use meaningful headings, accessible button labels, and descriptive alternative text for informative images. Decorative images will use empty alternative text.Preserve license and attribution content.assets/css/style.css — expected stylesheetPreserve the template’s colors, typography, cards, sidebar, and overall layout where practical.Make only necessary adjustments for:Long project titles and descriptions.Mobile layout and text wrapping.Visible keyboard focus.Readable text contrast.Any spacing affected by removed placeholder content.Avoid introducing a new styling framework.assets/js/script.js — expected scriptUpdate navigation behavior to match the retained sections.Check that navigation works with both keyboard and pointer input.Keep the active section and navigation state synchronized, including accessible state indicators where appropriate.Remove obsolete behavior tied to deleted sections, filters, or contact forms.Keep the implementation in plain JavaScript with no new dependencies.assets/images/ — expected image directoryRemove references to irrelevant template portraits, project thumbnails, client logos, and testimonial images.Prefer text-based project cards rather than inventing screenshots or adding unrelated stock images.If you provide approved images, use them with appropriate alternative text.Delete only confirmed unused placeholder assets; retain assets needed for the design or attribution.README.md, if presentBriefly document the portfolio’s purpose, projects, local preview steps, and testing checklist.Remove template sample identity information while preserving upstream credit and license notices.Avoid claiming tests were passed until they have actually been run.LICENSE and existing attributionPreserve the original license unchanged.Retain required attribution wherever it currently appears.Confirm the repository’s actual license requirements before removing any credit-bearing content.2. Assumptions and potential risksAssumptionsThe provided project descriptions are sufficient for the initial version.No portrait, project screenshots, public contact details, or project repository links are approved yet.The initial site can function as a static portfolio without a contact form.Navigation may be simplified to supported sections, such as About and Portfolio, while preserving the template’s navigation style.Your name and university are intended for public display; no additional personal information will be published.Potential risksTemplate dependencies: Removing sections may leave JavaScript selectors or event handlers pointing to missing elements. These will need to be checked together.Mobile overflow: The university name and research-project title may require wrapping adjustments.Accessibility gaps: The original template may need small focus, contrast, or navigation-state fixes.Unverified file structure: Exact edits cannot be finalized until the actual files are available.Residual placeholders: Sample details may remain in metadata, image alternative text, hidden sections, or documentation unless those locations are reviewed.License obligations: Removing template content must not remove required attribution.3. Proposed testing checklistContent and acceptance criteria Name, role, and university appear correctly. All three academic projects have accurate descriptions. No invented experience, qualifications, or skills appear. No template names, contact information, sample content, or irrelevant images remain. No private details are exposed. Original license and required attribution remain intact.Navigation and functionality Every retained navigation button opens its intended section. The correct navigation item is marked active. All controls work using keyboard input. Hidden sections do not leave interactive controls in the keyboard tab order. Links have valid, approved destinations. No broken image references or JavaScript console errors occur. No nonfunctional contact form remains.Responsive layout and accessibility Check narrow mobile, tablet, and desktop widths. Check for unwanted horizontal scrolling at approximately 320 CSS pixels. Confirm long titles and descriptions wrap without clipping. Check readability at 200% browser zoom. Confirm visible focus indicators and logical tab order. Check text contrast against WCAG 2.1 AA requirements. Confirm heading structure, control labels, and image alternative text. Check reduced-motion behavior if animations are retained.Scope Changes are limited to HTML, CSS, JavaScript, and necessary content files. No backend, database, authentication, analytics, or unnecessary dependencies are added. Existing design and layout remain recognizable.4. Question required before implementationCan you provide your current project files, or confirm that you are starting from an unmodified copy of the linked template and provide that copy?No additional personal information is required to begin. Public contact links, project links, and images can be omitted unless you choose to supply them.No code or files have been modified or generated. Implementation will wait for your review and approval of this plan.

## Human Review of AI Implementation Plan

| Review Item | My Response |
|---|---|
| Accepted plan element | I accepted the plan to preserve the existing website design while replacing placeholder content with my personal information and academic projects. |
| Revised plan element | I decided to keep styling changes minimal and include my verified technical skills from content-notes.md rather than listing only C++. |
| Risk the AI identified | Removing unused website sections could cause JavaScript errors if the script still references deleted elements. |
| Risk the AI missed | File paths that work locally may not work when deployed through GitHub Pages, potentially causing missing images or stylesheets. |

## Approval

I approve the implementation plan with the revisions described above. Changes should be implemented incrementally and reviewed before merging into the main branch.