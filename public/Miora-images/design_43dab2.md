# Miora --- Design Specification

> **Tagline:** A little space to feel.\
> **Product:** Emotional well-being and self-reflection platform\
> **Purpose:** Visual and interaction guidance for generating and
> refining the Miora web prototype.

## 1. Product overview

Miora gives people a calm space to express feelings through journaling,
optionally explore an AI-generated emotion prediction, review emotional
patterns over time, and find supportive resources.

The journal is the primary experience. Emotion analysis is optional and
must never be required to save an entry.

Core experience: 1. Visitor discovers Miora on the landing page. 2.
Visitor signs up or logs in. 3. User arrives at Journal Home. 4. User
writes, edits, saves, and revisits journal entries. 5. User may
optionally request emotion analysis for an entry. 6. User can
independently visit Visualisation, Solvea, Therapist, and Help &
Resources.

These destinations are not mandatory steps in one linear journey. They
remain independently accessible through main navigation.

## 2. Brand personality and visual direction

Miora should feel emotionally warm, welcoming, expressive, playful,
artistic, whimsical yet modern, minimal, calm, and non-judgmental---like
a thoughtfully designed digital journal.

Use the supplied moodboard and character references as inspiration for
emotional expression, colour relationships, and the idea of an emotion
wheel.

**Do not reproduce copyrighted character artwork, character designs,
names, logos, or film assets in the shipped interface.** Create original
emotion illustrations or abstract symbols that communicate broad
emotional ideas.

Avoid generic clinical dashboards, overly corporate layouts, dense
dashboards that make journaling secondary, and decorative effects that
reduce readability.

## 3. Colour system

### 3.1 Brand foundation

  Token              HEX         Intended use
  ------------------ ----------- ---------------------------
  Brand background   `#FAF9F6`   Main page background
  Brand text         `#493D40`   Primary text and headings

### 3.2 Nine-emotion palette

Preserve these exact HEX values.

  Emotion         HEX
  --------------- -----------
  Joy             `#FFF435`
  Anger           `#FE0211`
  Anxiety         `#F4B16B`
  Disgust         `#2DA75E`
  Envy            `#8EE6D8`
  Sadness         `#79B2E9`
  Ennui           `#DD7CFF`
  Fear            `#BDADD4`
  Embarrassment   `#FFA6DC`

Use these colours primarily in the emotion wheel, emotion labels, and
emotional visualisations. Do not use all nine at full intensity across
every screen. Maintain readable text contrast; use dark text or suitable
borders where needed.

### 3.3 Emotion wheel

Create a circular wheel divided into nine clearly labelled segments, one
per emotion. - Use the exact emotion HEX values above. - Keep segment
labels legible. - Provide a clear selected state. - On selection, show
the emotion name and its colour. - Use original illustrations, abstract
faces, or symbols rather than copied film characters. - Do not imply
that selecting a segment is a clinical assessment or diagnosis.

## 4. Typography

  Role                 Typeface     Suggested size
  -------------------- ---------- ----------------
  Display              Fraunces              40 px
  H1                   Fraunces              32 px
  H2                   Fraunces              24 px
  Body                 DM Sans               16 px
  Small / labels       DM Sans               14 px
  Handwritten accent   Caveat                22 px

Use Fraunces for expressive headings, DM Sans for readable interface
text, and Caveat sparingly for short decorative notes. Confirm font
availability and legibility in implementation.

## 5. Layout and component principles

-   Prioritise clear hierarchy and generous spacing.
-   Keep layouts responsive across desktop and mobile.
-   Use consistent spacing, corner radii, button heights, and card
    treatments.
-   Provide clear focus, hover, pressed, disabled, and selected states.
-   Do not rely on colour alone to communicate meaning.
-   Keep navigation consistent across the authenticated experience.
-   Make Help & Resources available from global navigation/footer and
    relevant support screens.

Core components: - Primary and secondary buttons - Text input and text
area - Journal entry card and journal editor - Navigation item - Emotion
wheel segment - Emotion result card - Trend chart / visualisation card -
Therapist profile card - Consent and access-control panel - Support
resource / helpline card - Empty, loading, success, and error states

## 6. Information architecture

``` text
MIORA
├── Landing Page
│   └── Sign Up / Log In
│       └── Journal Home
│           └── Journal
│               ├── New Entry
│               ├── Write / Edit Entry
│               ├── Save Entry
│               ├── View Previous Entries
│               └── Optional Emotion Analysis
│                   ├── Predicted Emotion
│                   └── Explanation
├── Visualisation
│   ├── Daily Trends
│   ├── Weekly Trends
│   ├── Monthly Trends
│   └── Yearly Trends
├── Solvea
│   ├── Conversation
│   └── Supportive Guidance
├── Therapist
│   ├── Browse Professionals
│   ├── Professional Profiles
│   ├── Explicit Record-Sharing Consent
│   └── Revoke Access
└── Help & Resources
    ├── Helplines / Emergency Support
    └── Well-being Resources
```

Global navigation provides independent access to Journal, Visualisation,
Solvea, Therapist, and Help & Resources.

## 7. Screens to generate

### 7.1 Landing Page

Introduce Miora with its identity and tagline, a short product
introduction, an original emotion-wheel visual, Get Started and Log In
actions, and uncluttered navigation.

### 7.2 Journal Home

Make journaling the most prominent action. Include a welcoming greeting,
prominent "Write a journal entry" action, recent entries, access to
previous entries, optional emotion-wheel preview, and main navigation.

### 7.3 Journal Entry

Include date, spacious writing area, Save Entry action, edit and return
actions, and optional "Analyse my emotions" action. Saving must work
even when analysis is skipped or unavailable.

### 7.4 Emotion Analysis Result

Show the predicted emotion when supported by the current model, a
plain-language explanation, a clear note that this is an AI prediction
and not a diagnosis, and a Return to Journal action.

**Model limitation:** The existing classifier has been described as
supporting six classes: joy, sadness, anger, fear, love, and surprise.
The nine-colour wheel is a broader visual identity. Do not claim the
current classifier can predict all nine wheel categories. Do not
fabricate confidence values or explanations the model does not provide.
Unsupported categories must be clearly distinguished until the model is
retrained and evaluated.

### 7.5 Visualisation

Include daily, weekly, monthly, and yearly views; clear, readable
charts; emotion labels as well as colours; and an empty state when there
is not enough saved data. Do not present trends as clinical conclusions.

### 7.6 Solvea

Include a supportive conversation interface, suggested reflection
prompts, non-judgmental language, relevant well-being activities and
resources, and clear access to Help & Resources.

The emotion classifier alone does not generate personalised guidance.
Treat Solvea as a separate conversational/support capability; do not
imply that the classifier itself produces solutions.

### 7.7 Therapist

Include browseable professional profiles, profile details, a
connection/request action, and a clear explanation of what information
may be shared.

Journal access requires explicit, informed user consent. Consent should
be specific, revocable, and separate from simply browsing or contacting
a professional.

### 7.8 Help & Resources

Include helplines and emergency support information, well-being
resources, grounding and breathing exercises, and clear access from
global navigation/footer and relevant screens.

Do not make urgent support dependent on an emotion prediction or
automated keyword detection.

## 8. Interaction requirements

-   Landing Page → Sign Up / Log In → Journal Home.
-   Journal Home → New Entry → Write / Edit → Save Entry.
-   Saving an entry does not require emotion analysis.
-   After saving, the user may choose to analyse the entry or return to
    the journal.
-   Emotion analysis is optional and user-initiated.
-   After viewing an emotion result, the user can return to Journal.
-   Visualisation, Solvea, Therapist, and Help & Resources are
    independent destinations.
-   Users can navigate between main destinations without completing a
    prescribed sequence.
-   Help & Resources remains globally accessible.
-   Therapist record sharing requires explicit consent and offers a way
    to revoke access.

## 9. Accessibility and trust

-   Use readable font sizes and sufficient contrast.
-   Do not communicate emotion categories through colour alone; include
    labels and accessible names.
-   Provide visible keyboard focus and clear interactive states.
-   Use plain language for AI-related explanations.
-   Do not describe emotion predictions as diagnoses.
-   Do not imply journal content is shared with therapists by default.
-   Explain data access and sharing before asking for consent.
-   Provide clear controls for revoking access.
-   Keep support resources easy to locate.

## 10. Prototype scope and quality checklist

The first prototype should demonstrate the primary experience rather
than implement a production mental-health service.

Must demonstrate: - Navigation between the eight main screens -
Landing-to-authentication-to-journal entry - Writing and saving a sample
entry - Optional emotion-analysis interaction - Viewing a sample
visualisation - Opening Solvea, Therapist, and Help & Resources -
Consent interaction for therapist record sharing

Before presenting: - \[ \] All nine emotion colours match the specified
HEX values. - \[ \] The emotion wheel has nine labelled segments. - \[
\] Original artwork is used in the interface. - \[ \] Journal is the
primary experience. - \[ \] Saving works independently of analysis. - \[
\] The current six-class model is not misrepresented as a nine-class
model. - \[ \] AI predictions are not described as diagnoses. - \[ \]
Therapist access requires explicit consent and can be revoked. - \[ \]
Help & Resources is easy to find. - \[ \] Main navigation works across
screens. - \[ \] Layouts are checked at desktop and mobile widths.

## 11. Guidance for AI design tools

When generating screens: 1. Treat this document as the source of truth
for product structure, palette, typography, and interactions. 2.
Generate a consistent set of screens, not unrelated visual concepts. 3.
Preserve the exact nine emotion HEX values. 4. Prioritise Journal Home
and Journal Entry. 5. Use original emotion illustrations; uploaded
character references are mood inspiration only. 6. Do not invent model
capabilities, clinical claims, privacy guarantees, or therapist
workflows beyond those specified here. 7. Use realistic placeholder
content where product data is not available. 8. Keep the prototype
visually polished but clearly distinguish prototype behaviour from
production functionality.
