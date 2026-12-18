# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AccessbilityTesting\Accessbility.spec.ts >> Accessibility Testing
- Location: tests\AccessbilityTesting\Accessbility.spec.ts:4:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  -    1
+ Received  + 1957

- Array []
+ Array [
+   Object {
+     "description": "Ensure an element's role supports its ARIA attributes",
+     "help": "Elements must only use supported ARIA attributes",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright",
+     "id": "aria-allowed-attr",
+     "impact": "critical",
+     "nodes": Array [
+       Object {
+         "all": Array [
+           Object {
+             "data": Object {
+               "messageKey": "singular",
+               "values": Array [
+                 "aria-valuenow=\"75\"",
+               ],
+             },
+             "id": "aria-allowed-attr",
+             "impact": "critical",
+             "message": "ARIA attribute is not allowed: aria-valuenow=\"75\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "any": Array [],
+         "failureSummary": "Fix all of the following:
+   ARIA attribute is not allowed: aria-valuenow=\"75\"",
+         "html": "<div aria-valuenow=\"75\" style=\"background:var(--border-light);border-radius:20px;height:8px;width:100%;margin:12px 0;\">
+                     <div style=\"background:var(--accent);height:8px;border-radius:20px;width:75%;\"></div>
+                 </div>",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           "div[aria-labelledby=\"profile-heading\"] > div:nth-child(4)",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.aria",
+       "wcag2a",
+       "wcag412",
+       "EN-301-549",
+       "EN-9.4.1.2",
+       "RGAAv4",
+       "RGAA-7.1.1",
+     ],
+   },
+   Object {
+     "description": "Ensure buttons have discernible text",
+     "help": "Buttons must have discernible text",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright",
+     "id": "button-name",
+     "impact": "critical",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "button-has-visible-text",
+             "impact": "critical",
+             "message": "Element does not have inner text that is visible to screen readers",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "implicit-label",
+             "impact": "critical",
+             "message": "Element does not have an implicit (wrapped) <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "explicit-label",
+             "impact": "critical",
+             "message": "Element does not have an explicit <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have inner text that is visible to screen readers
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element does not have an implicit (wrapped) <label>
+   Element does not have an explicit <label>
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<button class=\"btn-empty\" id=\"login-empty-btn\" type=\"button\">
+                             <i class=\"fas fa-question\" aria-hidden=\"true\"></i>
+                         </button>",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           "#login-empty-btn",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "button-has-visible-text",
+             "impact": "critical",
+             "message": "Element does not have inner text that is visible to screen readers",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "implicit-label",
+             "impact": "critical",
+             "message": "Element does not have an implicit (wrapped) <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "explicit-label",
+             "impact": "critical",
+             "message": "Element does not have an explicit <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have inner text that is visible to screen readers
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element does not have an implicit (wrapped) <label>
+   Element does not have an explicit <label>
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<button class=\"btn-icon-only\" type=\"button\" id=\"register-icon-btn\">
+                             <i class=\"fas fa-cog\" aria-hidden=\"true\"></i>
+                         </button>",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           "#register-icon-btn",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "button-has-visible-text",
+             "impact": "critical",
+             "message": "Element does not have inner text that is visible to screen readers",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "implicit-label",
+             "impact": "critical",
+             "message": "Element does not have an implicit (wrapped) <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "explicit-label",
+             "impact": "critical",
+             "message": "Element does not have an explicit <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have inner text that is visible to screen readers
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element does not have an implicit (wrapped) <label>
+   Element does not have an explicit <label>
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<button class=\"btn btn-danger btn-sm\" id=\"profile-empty-btn\" type=\"button\" style=\"min-width:44px;\">
+                         <i class=\"fas fa-trash\" aria-hidden=\"true\"></i>
+                     </button>",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           "#profile-empty-btn",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.name-role-value",
+       "wcag2a",
+       "wcag412",
+       "section508",
+       "section508.22.a",
+       "TTv5",
+       "TT6.a",
+       "EN-301-549",
+       "EN-9.4.1.2",
+       "ACT",
+       "RGAAv4",
+       "RGAA-11.9.1",
+     ],
+   },
+   Object {
+     "description": "Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds",
+     "help": "Elements must meet minimum color contrast ratio thresholds",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright",
+     "id": "color-contrast",
+     "impact": "serious",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#dbeafe",
+               "contrastRatio": 3.01,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#3b82f6",
+               "fontSize": "7.2pt (9.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.01 (foreground color: #3b82f6, background color: #dbeafe, font size: 7.2pt (9.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<span>practice</span>",
+                 "target": Array [
+                   ".navbar-brand > span",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.01 (foreground color: #3b82f6, background color: #dbeafe, font size: 7.2pt (9.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span>practice</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".navbar-brand > span",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#dbeafe",
+               "contrastRatio": 3.01,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#3b82f6",
+               "fontSize": "10.8pt (14.4px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.01 (foreground color: #3b82f6, background color: #dbeafe, font size: 10.8pt (14.4px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<span class=\"navbar-avatar\" aria-label=\"User avatar placeholder\">JD</span>",
+                 "target": Array [
+                   ".navbar-avatar",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.01 (foreground color: #3b82f6, background color: #dbeafe, font size: 10.8pt (14.4px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"navbar-avatar\" aria-label=\"User avatar placeholder\">JD</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".navbar-avatar",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.0pt (12px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"stat-card\">
+                     <div class=\"stat-icon\" aria-hidden=\"true\"><i class=\"fas fa-file-alt\"></i></div>
+                     <div class=\"stat-content\">
+                         <h4>Total Pages</h4>
+                         <p>12</p>
+                     </div>
+                 </div>",
+                 "target": Array [
+                   ".stat-card:nth-child(1)",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<h4>Total Pages</h4>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".stat-card:nth-child(1) > .stat-content > h4",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.0pt (12px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"stat-card\">",
+                 "target": Array [
+                   ".stat-card:nth-child(2)",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<h4>Issues Found</h4>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".stat-card:nth-child(2) > .stat-content > h4",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.0pt (12px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"stat-card\">",
+                 "target": Array [
+                   ".stat-card:nth-child(3)",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<h4>Compliant</h4>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".stat-card:nth-child(3) > .stat-content > h4",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.0pt (12px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"stat-card\">",
+                 "target": Array [
+                   ".stat-card:nth-child(4)",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<h4>Playwright</h4>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".stat-card:nth-child(4) > .stat-content > h4",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.6pt (12.8px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"login-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"login-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<div class=\"form-hint\" id=\"login-email-hint\">We'll never share your email.</div>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#login-email-hint",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 1.8,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#b8c2d0",
+               "fontSize": "9.6pt (12.8px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 1.8 (foreground color: #b8c2d0, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"login-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"login-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 1.8 (foreground color: #b8c2d0, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<div class=\"form-hint text-low-contrast\" style=\"margin-top:2px;\">
+                             <i class=\"fas fa-info-circle\" aria-hidden=\"true\"></i>
+                             This hint has low contrast.
+                         </div>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".form-hint.text-low-contrast",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#3b82f6",
+               "contrastRatio": 3.67,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#ffffff",
+               "fontSize": "10.8pt (14.4px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #3b82f6, font size: 10.8pt (14.4px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<button type=\"submit\" class=\"btn btn-primary\" id=\"login-submit\">
+                             <i class=\"fas fa-arrow-right\" aria-hidden=\"true\"></i>
+                             Sign In
+                         </button>",
+                 "target": Array [
+                   "#login-submit",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #3b82f6, font size: 10.8pt (14.4px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<button type=\"submit\" class=\"btn btn-primary\" id=\"login-submit\">
+                             <i class=\"fas fa-arrow-right\" aria-hidden=\"true\"></i>
+                             Sign In
+                         </button>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#login-submit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.6pt (12.8px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"login-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"login-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span style=\"font-size:0.8rem;color:var(--text-muted);\">Empty button — no accessible name</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#login-form > .flex-center.flex.flex-wrap > span:nth-child(3)",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.6pt (12.8px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"login-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"login-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<div aria-invalid=\"true\" style=\"font-size:0.8rem;color:var(--text-muted);margin-top:4px;\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#login-form > div:nth-child(5)",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.6pt (12.8px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"login-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"login-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<code>aria-invalid=\"true\"</code>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#login-form > div:nth-child(5) > code",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 1.8,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#b8c2d0",
+               "fontSize": "10.2pt (13.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 1.8 (foreground color: #b8c2d0, background color: #ffffff, font size: 10.2pt (13.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"login-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"login-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 1.8 (foreground color: #b8c2d0, background color: #ffffff, font size: 10.2pt (13.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"#\" class=\"text-low-contrast\" style=\"text-decoration:none;font-size:0.85rem;\">
+                             Forgot password? (low contrast)
+                         </a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "div:nth-child(6) > .text-low-contrast[href=\"#\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#3b82f6",
+               "contrastRatio": 3.67,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#ffffff",
+               "fontSize": "10.8pt (14.4px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #3b82f6, font size: 10.8pt (14.4px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<button type=\"submit\" class=\"btn btn-primary\">
+                             <i class=\"fas fa-user-plus\" aria-hidden=\"true\"></i>
+                             Create Account
+                         </button>",
+                 "target": Array [
+                   "#register-form > .flex-center.flex.flex-wrap > .btn-primary.btn[type=\"submit\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #3b82f6, font size: 10.8pt (14.4px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<button type=\"submit\" class=\"btn btn-primary\">
+                             <i class=\"fas fa-user-plus\" aria-hidden=\"true\"></i>
+                             Create Account
+                         </button>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#register-form > .flex-center.flex.flex-wrap > .btn-primary.btn[type=\"submit\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.6pt (12.8px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"register-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"register-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span style=\"font-size:0.8rem;color:var(--text-muted);\">Icon button — no accessible name</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#register-form > .flex-center.flex.flex-wrap > span:nth-child(3)",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.6pt (12.8px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"register-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"register-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<div aria-labelledby=\"non-existent-id\" style=\"font-size:0.8rem;color:var(--text-muted);margin-top:4px;\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "div[aria-labelledby=\"non-existent-id\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.6pt (12.8px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"register-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"register-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<code>aria-labelledby=\"non-existent-id\"</code>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "div[aria-labelledby=\"non-existent-id\"] > code",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 1.8,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#b8c2d0",
+               "fontSize": "9.6pt (12.8px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 1.8 (foreground color: #b8c2d0, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"register-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"register-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 1.8 (foreground color: #b8c2d0, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<p class=\"text-low-contrast\" style=\"font-size:0.8rem;margin-top:8px;\">
+                         By registering you agree to our terms. (low contrast)
+                     </p>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#register-form > .text-low-contrast",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "10.2pt (13.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 10.2pt (13.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"avatar-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"avatar-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 10.2pt (13.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<p style=\"color:var(--text-muted);font-size:0.85rem;\">jane@example.com</p>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "div[aria-labelledby=\"avatar-heading\"] > div:nth-child(2) > div > p:nth-child(2)",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 1.8,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#b8c2d0",
+               "fontSize": "9.6pt (12.8px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 1.8 (foreground color: #b8c2d0, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"avatar-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"avatar-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 1.8 (foreground color: #b8c2d0, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<p class=\"text-low-contrast\" style=\"font-size:0.8rem;\">
+                         <i class=\"fas fa-check-circle\" aria-hidden=\"true\"></i>
+                         Verified member (low contrast)
+                     </p>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "div[aria-labelledby=\"avatar-heading\"] > div:nth-child(2) > .text-low-contrast",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.0pt (12px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"avatar-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"avatar-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span style=\"font-size:0.75rem;color:var(--text-muted);\">Empty link — no accessible name</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "div:nth-child(2) > span:nth-child(5)",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 1.8,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#b8c2d0",
+               "fontSize": "9.6pt (12.8px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 1.8 (foreground color: #b8c2d0, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"profile-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"profile-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 1.8 (foreground color: #b8c2d0, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"text-low-contrast\" style=\"font-size:0.8rem;\">
+                             <i class=\"fas fa-clock\" aria-hidden=\"true\"></i>
+                             Last active: 2 hours ago (low contrast)
+                         </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".profile-info > .text-low-contrast",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.0pt (12px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"profile-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"profile-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span style=\"font-size:0.75rem;color:var(--text-muted);\">
+                     <code>aria-valuenow</code> on a div without <code>role</code> (invalid)
+                 </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "div[aria-labelledby=\"profile-heading\"] > span",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.0pt (12px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"profile-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"profile-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<code>aria-valuenow</code>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "code:nth-child(1)",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.0pt (12px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"profile-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"profile-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.0pt (12px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<code>role</code>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "span > code:nth-child(2)",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#3b82f6",
+               "contrastRatio": 3.67,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#ffffff",
+               "fontSize": "9.6pt (12.8px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #3b82f6, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<button class=\"btn btn-primary btn-sm\">
+                         <i class=\"fas fa-edit\" aria-hidden=\"true\"></i>
+                         Edit Profile
+                     </button>",
+                 "target": Array [
+                   ".btn-sm.btn-primary.btn",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.67 (foreground color: #ffffff, background color: #3b82f6, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<button class=\"btn btn-primary btn-sm\">
+                         <i class=\"fas fa-edit\" aria-hidden=\"true\"></i>
+                         Edit Profile
+                     </button>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".btn-sm.btn-primary.btn",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.6pt (12.8px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"profile-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"profile-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span style=\"font-size:0.8rem;color:var(--text-muted);\">Empty button — no accessible name</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "div[aria-labelledby=\"profile-heading\"] > .flex.flex-wrap > span:nth-child(3)",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 1.8,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#b8c2d0",
+               "fontSize": "10.2pt (13.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 1.8 (foreground color: #b8c2d0, background color: #ffffff, font size: 10.2pt (13.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"card\" role=\"region\" aria-labelledby=\"profile-heading\">",
+                 "target": Array [
+                   "div[aria-labelledby=\"profile-heading\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 1.8 (foreground color: #b8c2d0, background color: #ffffff, font size: 10.2pt (13.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"#\" class=\"text-low-contrast\" style=\"text-decoration:none;font-size:0.85rem;\">
+                         View activity log (low contrast)
+                     </a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "div:nth-child(7) > .text-low-contrast[href=\"#\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#ffffff",
+               "contrastRatio": 3.05,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "8.4pt (11.2px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 8.4pt (11.2px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<span class=\"ad-badge\">Sponsored</span>",
+                 "target": Array [
+                   ".ad-badge",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.05 (foreground color: #8a94a6, background color: #ffffff, font size: 8.4pt (11.2px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"ad-badge\">Sponsored</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".ad-badge",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f6f8fc",
+               "contrastRatio": 2.87,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.6pt (12.8px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 2.87 (foreground color: #8a94a6, background color: #f6f8fc, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<body>",
+                 "target": Array [
+                   "body",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 2.87 (foreground color: #8a94a6, background color: #f6f8fc, font size: 9.6pt (12.8px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<p style=\"font-size:0.8rem;color:var(--text-muted);margin-top:-8px;margin-bottom:16px;\">
+                 <i class=\"fas fa-eye-slash\" aria-hidden=\"true\"></i>
+                 This banner is <strong>excluded</strong> from accessibility scans (advertisement).
+             </p>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#section-ad > p",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f6f8fc",
+               "contrastRatio": 2.87,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "9.6pt (12.8px)",
+               "fontWeight": "bold",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 2.87 (foreground color: #8a94a6, background color: #f6f8fc, font size: 9.6pt (12.8px), font weight: bold). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<body>",
+                 "target": Array [
+                   "body",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 2.87 (foreground color: #8a94a6, background color: #f6f8fc, font size: 9.6pt (12.8px), font weight: bold). Expected contrast ratio of 4.5:1",
+         "html": "<strong>excluded</strong>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "p > strong",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f6f8fc",
+               "contrastRatio": 2.87,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "10.2pt (13.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 2.87 (foreground color: #8a94a6, background color: #f6f8fc, font size: 10.2pt (13.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<body>",
+                 "target": Array [
+                   "body",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 2.87 (foreground color: #8a94a6, background color: #f6f8fc, font size: 10.2pt (13.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<div>
+                 © 2026 <strong>a11y Practice</strong> · Built for Playwright Accessibility Testing
+                 <span style=\"color:var(--text-low-contrast);margin-left:8px;\">(footer excluded from scans)</span>
+             </div>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "footer > div:nth-child(1)",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f6f8fc",
+               "contrastRatio": 2.87,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#8a94a6",
+               "fontSize": "10.2pt (13.6px)",
+               "fontWeight": "bold",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 2.87 (foreground color: #8a94a6, background color: #f6f8fc, font size: 10.2pt (13.6px), font weight: bold). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<body>",
+                 "target": Array [
+                   "body",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 2.87 (foreground color: #8a94a6, background color: #f6f8fc, font size: 10.2pt (13.6px), font weight: bold). Expected contrast ratio of 4.5:1",
+         "html": "<strong>a11y Practice</strong>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "div:nth-child(1) > strong",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f6f8fc",
+               "contrastRatio": 1.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#b8c2d0",
+               "fontSize": "10.2pt (13.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 1.69 (foreground color: #b8c2d0, background color: #f6f8fc, font size: 10.2pt (13.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<body>",
+                 "target": Array [
+                   "body",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 1.69 (foreground color: #b8c2d0, background color: #f6f8fc, font size: 10.2pt (13.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span style=\"color:var(--text-low-contrast);margin-left:8px;\">(footer excluded from scans)</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "footer > div:nth-child(1) > span",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.color",
+       "wcag2aa",
+       "wcag143",
+       "TTv5",
+       "TT13.c",
+       "EN-301-549",
+       "EN-9.1.4.3",
+       "ACT",
+       "RGAAv4",
+       "RGAA-3.2.1",
+     ],
+   },
+   Object {
+     "description": "Ensure <img> elements have alternative text or a role of none or presentation",
+     "help": "Images must have alternative text",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright",
+     "id": "image-alt",
+     "impact": "critical",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "has-alt",
+             "impact": "critical",
+             "message": "Element does not have an alt attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have an alt attribute
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<img src=\"data:image/svg+xml,%...\" width=\"120\" height=\"120\" class=\"avatar\" id=\"profile-avatar-img\" style=\"width:120px;height:1...\">",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           "#profile-avatar-img",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "has-alt",
+             "impact": "critical",
+             "message": "Element does not have an alt attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have an alt attribute
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<img src=\"data:image/svg+xml,%...\" width=\"80\" height=\"80\" class=\"avatar\" style=\"width:80px;height:80...\">",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           "img[width=\"80\"]",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.text-alternatives",
+       "wcag2a",
+       "wcag111",
+       "section508",
+       "section508.22.a",
+       "TTv5",
+       "TT7.a",
+       "TT7.b",
+       "EN-301-549",
+       "EN-9.1.1.1",
+       "ACT",
+       "RGAAv4",
+       "RGAA-1.1.1",
+     ],
+   },
+   Object {
+     "description": "Ensure that elements labelled through their content must have their visible text as part of their accessible name",
+     "help": "Elements must have their visible text as part of their accessible name",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright",
+     "id": "label-content-name-mismatch",
+     "impact": "serious",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "label-content-name-mismatch",
+             "impact": "serious",
+             "message": "Text inside the element is not included in the accessible name",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Text inside the element is not included in the accessible name",
+         "html": "<a href=\"#\" class=\"navbar-brand\" aria-label=\"Accessibility Test Practice home\">
+                 <i class=\"fas fa-universal-access\" aria-hidden=\"true\"></i>
+                 a11y<span>practice</span>
+             </a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".navbar-brand",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.semantics",
+       "wcag21a",
+       "wcag253",
+       "EN-301-549",
+       "EN-9.2.5.3",
+       "RGAAv4",
+       "RGAA-6.1.5",
+     ],
+   },
+   Object {
+     "description": "Ensure that every form element has a visible label and is not solely labeled using hidden labels, or the title or aria-describedby attributes",
+     "help": "Form elements should have a visible label",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright",
+     "id": "label-title-only",
+     "impact": "serious",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [],
+         "failureSummary": "Fix all of the following:
+   Only title used to generate label for form element",
+         "html": "<input type=\"email\" class=\"form-control\" placeholder=\"Enter your email address\" id=\"login-email\" name=\"email\" aria-describedby=\"login-email-hint\">",
+         "impact": "serious",
+         "none": Array [
+           Object {
+             "data": null,
+             "id": "title-only",
+             "impact": "serious",
+             "message": "Only title used to generate label for form element",
+             "relatedNodes": Array [],
+           },
+         ],
+         "target": Array [
+           "input[placeholder=\"Enter your email address\"]",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.forms",
+       "best-practice",
+     ],
+   },
+   Object {
+     "description": "Ensure the contentinfo landmark is at top level",
+     "help": "Contentinfo landmark should not be contained in another landmark",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/landmark-contentinfo-is-top-level?application=playwright",
+     "id": "landmark-contentinfo-is-top-level",
+     "impact": "moderate",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "role": "contentinfo",
+             },
+             "id": "landmark-is-top-level",
+             "impact": "moderate",
+             "message": "The contentinfo landmark is contained in another landmark.",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   The contentinfo landmark is contained in another landmark.",
+         "html": "<footer class=\"footer\" role=\"contentinfo\">",
+         "impact": "moderate",
+         "none": Array [],
+         "target": Array [
+           "footer",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.semantics",
+       "best-practice",
+     ],
+   },
+   Object {
+     "description": "Ensure links have discernible text",
+     "help": "Links must have discernible text",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright",
+     "id": "link-name",
+     "impact": "serious",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "has-visible-text",
+             "impact": "serious",
+             "message": "Element does not have text that is visible to screen readers",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "serious",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "serious",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "serious",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix all of the following:
+   Element is in tab order and does not have accessible text
+
+ Fix any of the following:
+   Element does not have text that is visible to screen readers
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute",
+         "html": "<a href=\"#\" id=\"empty-link\" style=\"display:inline-block;width:36px;height:36px;border-radius:50%;background:var(--border-light);\"></a>",
+         "impact": "serious",
+         "none": Array [
+           Object {
+             "data": null,
+             "id": "focusable-no-name",
+             "impact": "serious",
+             "message": "Element is in tab order and does not have accessible text",
+             "relatedNodes": Array [],
+           },
+         ],
+         "target": Array [
+           "#empty-link",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "has-visible-text",
+             "impact": "serious",
+             "message": "Element does not have text that is visible to screen readers",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "serious",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "serious",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "serious",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix all of the following:
+   Element is in tab order and does not have accessible text
+
+ Fix any of the following:
+   Element does not have text that is visible to screen readers
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute",
+         "html": "<a href=\"#\" style=\"display:inline-block;width:20px;height:20px;background:var(--border-light);border-radius:4px;\"></a>",
+         "impact": "serious",
+         "none": Array [
+           Object {
+             "data": null,
+             "id": "focusable-no-name",
+             "impact": "serious",
+             "message": "Element is in tab order and does not have accessible text",
+             "relatedNodes": Array [],
+           },
+         ],
+         "target": Array [
+           ".footer-links > a[href=\"#\"]:nth-child(4)",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.name-role-value",
+       "wcag2a",
+       "wcag244",
+       "wcag412",
+       "section508",
+       "section508.22.a",
+       "TTv5",
+       "TT6.a",
+       "EN-301-549",
+       "EN-9.2.4.4",
+       "EN-9.4.1.2",
+       "ACT",
+       "RGAAv4",
+       "RGAA-6.2.1",
+     ],
+   },
+   Object {
+     "description": "Ensure that the page, or at least one of its frames contains a level-one heading",
+     "help": "Page should contain a level-one heading",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright",
+     "id": "page-has-heading-one",
+     "impact": "moderate",
+     "nodes": Array [
+       Object {
+         "all": Array [
+           Object {
+             "data": null,
+             "id": "page-has-heading-one",
+             "impact": "moderate",
+             "message": "Page must have a level-one heading",
+             "relatedNodes": Array [],
+           },
+         ],
+         "any": Array [],
+         "failureSummary": "Fix all of the following:
+   Page must have a level-one heading",
+         "html": "<html lang=\"en\">",
+         "impact": "moderate",
+         "none": Array [],
+         "target": Array [
+           "html",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.semantics",
+       "best-practice",
+     ],
+   },
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e3]:
      - link "Accessibility Test Practice home" [ref=e4] [cursor=pointer]:
        - /url: "#"
        - generic [aria-hidden] [ref=e5]: 
        - text: a11y
        - generic [ref=e6]: practice
      - navigation "Main navigation" [ref=e7]:
        - list [ref=e8]:
          - listitem [ref=e9]:
            - link "Login" [ref=e10] [cursor=pointer]:
              - /url: "#section-login"
          - listitem [ref=e11]:
            - link "Register" [ref=e12] [cursor=pointer]:
              - /url: "#section-register"
          - listitem [ref=e13]:
            - link "Profile" [ref=e14] [cursor=pointer]:
              - /url: "#section-profile"
          - listitem [ref=e15]:
            - link "Ad" [ref=e16] [cursor=pointer]:
              - /url: "#section-ad"
          - listitem [ref=e17]:
            - generic "User avatar placeholder" [ref=e18]: JD
  - main [ref=e19]:
    - region "Dashboard summary" [ref=e20]:
      - generic [ref=e21]:
        - generic [ref=e22]:
          - generic [ref=e24]: 
          - generic [ref=e25]:
            - heading "Total Pages" [level=4] [ref=e26]
            - paragraph [ref=e27]: "12"
        - generic [ref=e28]:
          - generic [ref=e30]: 
          - generic [ref=e31]:
            - heading "Issues Found" [level=4] [ref=e32]
            - paragraph [ref=e33]: 9 · axe-core
        - generic [ref=e34]:
          - generic [ref=e36]: 
          - generic [ref=e37]:
            - heading "Compliant" [level=4] [ref=e38]
            - paragraph [ref=e39]: 73%
        - generic [ref=e40]:
          - generic [ref=e42]: 
          - generic [ref=e43]:
            - heading "Playwright" [level=4] [ref=e44]
            - paragraph [ref=e45]: v1.48 · ready
    - region [ref=e47]:
      - generic [ref=e48]:
        - heading "Login 4 issues" [level=2] [ref=e49]:
          - generic [aria-hidden] [ref=e50]: 
          - text: Login
          - generic [ref=e51]: 4 issues
        - generic [ref=e52]: violations
      - generic [ref=e53]:
        - generic [ref=e54]:
          - textbox "Enter your email address" [ref=e55]
          - generic [ref=e56]: We'll never share your email.
          - generic [ref=e57]:
            - generic [aria-hidden] [ref=e58]: 
            - text: This hint has low contrast.
          - text: no labellow contrast
        - generic [ref=e59]:
          - textbox "Enter your password" [ref=e60]
          - text: no label
        - generic [ref=e61]:
          - button "Sign In" [ref=e62] [cursor=pointer]:
            - generic [aria-hidden] [ref=e63]: 
            - text: Sign In
          - button [ref=e64] [cursor=pointer]:
            - generic [aria-hidden] [ref=e65]: "?"
          - generic [ref=e66]: Empty button — no accessible name
          - generic [ref=e67]: empty btn
        - generic [ref=e68]:
          - generic [aria-hidden] [ref=e69]: 
          - text: This div has
          - code [ref=e70]: aria-invalid="true"
          - text: (invalid on non-interactive element)
        - generic [ref=e71]:
          - link "Forgot password? (low contrast)" [ref=e72] [cursor=pointer]:
            - /url: "#"
          - text: low contrast
      - generic [ref=e73]:
        - strong [ref=e74]: "⛔ Violations:"
        - text: missing labels for email & password, empty button, duplicate ID, invalid ARIA, low contrast text.
    - generic [ref=e75]:
      - region [ref=e76]:
        - generic [ref=e77]:
          - heading "Register 5 issues" [level=2] [ref=e78]:
            - generic [aria-hidden] [ref=e79]: 
            - text: Register
            - generic [ref=e80]: 5 issues
          - generic [ref=e81]: violations
        - generic [ref=e82]:
          - generic [ref=e83]:
            - textbox "Full name" [ref=e84]
            - text: no label
          - generic [ref=e85]:
            - textbox "Choose a username" [ref=e86]
            - text: no label
          - generic [ref=e87]:
            - generic [ref=e88]: Email address
            - textbox "Email address" [ref=e89]:
              - /placeholder: you@example.com
          - generic [ref=e90]:
            - textbox "Create a password" [ref=e91]
            - text: no label
          - generic [ref=e92]:
            - button "Create Account" [ref=e93] [cursor=pointer]:
              - generic [aria-hidden] [ref=e94]: 
              - text: Create Account
            - button [ref=e95] [cursor=pointer]:
              - generic [aria-hidden] [ref=e96]: 
            - generic [ref=e97]: Icon button — no accessible name
            - generic [ref=e98]: empty btn
          - generic [ref=e99]:
            - generic [aria-hidden] [ref=e100]: 
            - text: This uses
            - code [ref=e101]: aria-labelledby="non-existent-id"
            - text: (invalid reference)
          - paragraph [ref=e102]: By registering you agree to our terms. (low contrast)
          - text: low contrast
        - generic [ref=e103]:
          - strong [ref=e104]: "⛔ Violations:"
          - text: missing labels (name, username, password), duplicate ID, empty icon button, invalid ARIA, low contrast.
      - region [ref=e105]:
        - generic [ref=e106]:
          - heading "Avatar Preview 1 issue" [level=2] [ref=e107]:
            - generic [aria-hidden] [ref=e108]: 
            - text: Avatar Preview
            - generic [ref=e109]: 1 issue
          - generic [ref=e110]: violations
        - generic [ref=e111]:
          - generic [ref=e113]:
            - paragraph [ref=e114]: Jane Doe
            - paragraph [ref=e115]: jane@example.com
          - paragraph [ref=e116]:
            - generic [aria-hidden] [ref=e117]: 
            - text: Verified member (low contrast)
          - link [ref=e118] [cursor=pointer]:
            - /url: "#"
          - generic [ref=e119]: Empty link — no accessible name
          - generic [ref=e120]: missing alt
          - generic [ref=e121]: low contrast
        - generic [ref=e122]:
          - strong [ref=e123]: "⛔ Violations:"
          - text: image missing
          - code [ref=e124]: alt
          - text: ", empty link, low contrast text."
    - region [ref=e126]:
      - generic [ref=e127]:
        - heading "User Profile 4 issues" [level=2] [ref=e128]:
          - generic [aria-hidden] [ref=e129]: 
          - text: User Profile
          - generic [ref=e130]: 4 issues
        - generic [ref=e131]: violations
      - generic [ref=e132]:
        - generic [ref=e134]:
          - heading "Alex Rivera" [level=3] [ref=e135]
          - paragraph [ref=e136]: Product Designer · alex.r@company.co
          - generic [ref=e137]:
            - generic [aria-hidden] [ref=e138]: 
            - text: "Last active: 2 hours ago (low contrast)"
          - text: low contrast
        - generic [ref=e139]: missing alt
      - generic [ref=e142]:
        - code [ref=e143]: aria-valuenow
        - text: on a div without
        - code [ref=e144]: role
        - text: (invalid)
      - generic [ref=e145]:
        - button "Edit Profile" [ref=e146] [cursor=pointer]:
          - generic [aria-hidden] [ref=e147]: 
          - text: Edit Profile
        - button [ref=e148] [cursor=pointer]:
          - generic [aria-hidden] [ref=e149]: 
        - generic [ref=e150]: Empty button — no accessible name
        - generic [ref=e151]: empty btn
      - generic [ref=e152]:
        - link "View activity log (low contrast)" [ref=e153] [cursor=pointer]:
          - /url: "#"
        - text: low contrast
      - generic [ref=e154]:
        - strong [ref=e155]: "⛔ Violations:"
        - text: image missing
        - code [ref=e156]: alt
        - text: ", duplicate ID, invalid ARIA ("
        - code [ref=e157]: aria-valuenow
        - text: ), empty button, low contrast text.
    - region "Advertisement" [ref=e158]:
      - complementary "Sponsored content" [ref=e159]:
        - generic [ref=e160]:
          - generic [ref=e162]: 
          - generic [ref=e163]:
            - strong [ref=e164]: ✨ Accessibility Pro
            - text: — Test your sites with axe-core & Playwright.
            - generic [ref=e165]:
              - text: Get 20% off with code
              - strong [ref=e166]: A11Y20
        - generic [ref=e167]: Sponsored
      - paragraph [ref=e168]:
        - generic [aria-hidden] [ref=e169]: 
        - text: This banner is
        - strong [ref=e170]: excluded
        - text: from accessibility scans (advertisement).
    - contentinfo [ref=e171]:
      - generic [ref=e172]:
        - text: © 2026
        - strong [ref=e173]: a11y Practice
        - text: · Built for Playwright Accessibility Testing (footer excluded from scans)
      - generic [ref=e174]:
        - link "Privacy" [ref=e175] [cursor=pointer]:
          - /url: "#"
        - link "Terms" [ref=e176] [cursor=pointer]:
          - /url: "#"
        - link "Docs" [ref=e177] [cursor=pointer]:
          - /url: "#"
        - link [ref=e178] [cursor=pointer]:
          - /url: "#"
    - region "Accessibility violation summary" [ref=e179]:
      - generic [ref=e180]:
        - heading "Violations Quick Reference" [level=3] [ref=e181]:
          - generic [aria-hidden] [ref=e182]: 
          - text: Violations Quick Reference
        - generic [ref=e183]:
          - generic [ref=e184]:
            - generic [ref=e185]: axe
            - code [ref=e186]: image-alt
            - text: — Avatar images missing alt
          - generic [ref=e187]:
            - generic [ref=e188]: axe
            - code [ref=e189]: label
            - text: — Login / Register missing labels
          - generic [ref=e190]:
            - generic [ref=e191]: axe
            - code [ref=e192]: button-name
            - text: — Empty & icon-only buttons
          - generic [ref=e193]:
            - generic [ref=e194]: axe
            - code [ref=e195]: link-name
            - text: — Empty link in profile
          - generic [ref=e196]:
            - generic [ref=e197]: axe
            - code [ref=e198]: color-contrast
            - text: — Low contrast text多处
          - generic [ref=e199]:
            - generic [ref=e200]: axe
            - code [ref=e201]: duplicate-id
            - text: — Duplicate ID attributes
          - generic [ref=e202]:
            - generic [ref=e203]: axe
            - code [ref=e204]: aria-valid-attr
            - text: — Invalid ARIA usage
          - generic [ref=e205]:
            - generic [ref=e206]: excluded
            - text: Ad banner & footer are excluded from scans
```

# Test source

```ts
  1 | import {test, expect} from "@playwright/test"
  2 | import AxeBuilder from "@axe-core/playwright"
  3 | 
  4 | test("Accessibility Testing", async ({page}) =>{
  5 |     await page.goto("https://sdetqa.vercel.app/accessibility_test_app")
  6 |     const results = await new AxeBuilder({page}).analyze();
> 7 |     expect(results.violations).toEqual([])
    |                                ^ Error: expect(received).toEqual(expected) // deep equality
  8 | })
```