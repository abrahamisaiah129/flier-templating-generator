# PropKit Application Workflow

This document describes the PropKit application flow, the data flow, and the role of every tracked project file.

## 1. Application purpose

PropKit turns raw Nigerian real-estate property briefs into editable, branded marketing flyers and social-media captions.

The main workflow is:

```text
Raw brief / URL / images
        |
        v
New Property page
        |
        v
Brief extraction and property data
        |
        v
Review and correction
        |
        v
Flyer editor and caption generator
        |
        v
PNG / ZIP export
        |
        v
Save property to localStorage
        |
        v
Dashboard and History
```

## 2. Global application flow

```text
template_generator/app/layout.tsx
  -> Loads fonts and global styles
  -> Wraps the application with PropKitProvider

template_generator/context/PropKitContext.tsx
  -> Owns navigation state
  -> Owns active property and flyer state
  -> Loads and saves localStorage data
  -> Starts the extraction workflow

template_generator/app/page.tsx
  -> Reads activeView from the context
  -> Displays Dashboard, New Property, History, Converter, Review, or Kit

template_generator/components/layout/AppLayout.tsx
  -> Provides the shared page shell
  -> Renders Sidebar, TopBar, SettingsModal, and page content
```

The application uses client-side state and browser `localStorage`. There is no database in the current implementation.

## 3. New property flow

```text
User opens /new
  -> app/new/page.tsx
  -> components/new-property/NewPropertyView.tsx

User enters one to three briefs
  -> components/new-property/BriefInputTabs.tsx

User optionally adds a listing URL
  -> NewPropertyView stores briefUrl
  -> API option: app/api/extract-brief/route.ts

User uploads property photos
  -> components/new-property/MediaDropzone.tsx
  -> components/new-property/ImageThumbnailGrid.tsx
  -> Images are converted to data URLs

User selects a flyer template
  -> components/TemplateSelectorModal.tsx
  -> data/templates/index.ts
  -> utils/storage.ts for custom templates

User clicks "Extract Specs & Generate Flyer"
  -> NewPropertyView validates briefs and images
  -> PropKitContext.startExtraction()
  -> utils/extractor.ts: extractDetailsLocally()
  -> Context stores currentReviewData and currentImages
  -> activeView changes to "review"
```

The current main form uses the local deterministic extractor directly. The `/api/extract-brief` route is available for URL enrichment and optional OpenRouter/OpenAI synthesis.

## 4. Property extraction data flow

```text
Raw brief text
  -> extractDetailsLocally()
  -> PropertyData
```

`PropertyData` contains:

```text
propertyTitle
propertyType
location
bedrooms
bathrooms
priceNGN
furnished
documentation
description
features
reviewFlags
```

Extraction rules are implemented in:

```text
template_generator/utils/extractor.ts
```

The extractor identifies bedrooms, bathrooms, prices, property types, Nigerian locations, documentation, furnishing status, and common amenities. Missing values are marked for review.

## 5. Review flow

```text
activeView === "review"
  -> components/ReviewAndKitView.tsx
  -> components/kit/PropertyReviewStep.tsx
```

The user can:

```text
Edit property title, type, location, bedrooms, price, and documentation
Add or remove amenities
Upload more photos
Set a hero photo
Delete photos
Switch between multiple properties
Click "Generate Marketing Kit & Flyers"
```

When the user proceeds:

```text
PropertyReviewStep
  -> ReviewAndKitView.handleProceedToKit()
  -> Creates a PropertyItem
  -> PropKitContext.saveProperty()
  -> utils/storage.ts.saveStoredProperty()
  -> Changes step from "review" to "kit"
```

## 6. Marketing kit flow

```text
ReviewAndKitView
  -> components/kit/MarketingKitStep.tsx
  -> components/canvas/FlyerCanvas.tsx
  -> components/canvas/CanvasInspectorToolbar.tsx
```

The marketing kit provides:

```text
Live 1080 x 1350 flyer preview
Template switching
Text and image selection
Drag and reposition controls
Text width and wrapping controls
Font size and scale controls
Auto-fit and reset controls
Caption generation and editing
PNG export
Separate multi-flyer export
ZIP batch export
```

The customization state is handled by:

```text
template_generator/hooks/useFlyerCustomization.ts
template_generator/hooks/useCanvasInteraction.ts
```

The actual flyer layouts are defined in:

```text
template_generator/data/templates/bmi.tsx
template_generator/data/templates/eko.tsx
template_generator/data/templates/enose.tsx
```

The template registry and shared template types are defined in:

```text
template_generator/data/templates/index.ts
template_generator/data/templates/types.ts
```

## 7. Export data flow

```text
FlyerCanvas SVG
  -> svgToPngBlob()
  -> Browser Blob
  -> Downloaded PNG
```

For multiple images:

```text
Each offscreen flyer SVG
  -> BatchExportOffscreen.tsx
  -> svgToPngBlob()
  -> JSZip
  -> Downloaded ZIP
```

The caption is added to the ZIP as:

```text
instagram-caption.txt
```

## 8. History and dashboard flow

```text
PropKitProvider mounts
  -> utils/storage.ts.getStoredProperties()
  -> Properties load from localStorage
  -> Dashboard and History receive properties
```

Dashboard:

```text
/ or /dashboard
  -> app/page.tsx or app/dashboard/page.tsx
  -> components/dashboard/DashboardView.tsx
  -> components/dashboard/QuickStats.tsx
  -> components/dashboard/RecentPropertiesGrid.tsx
```

History:

```text
/history
  -> app/history/page.tsx
  -> components/history/HistoryView.tsx
  -> components/history/HistoryFilterBar.tsx
  -> components/history/HistoryPropertyCard.tsx
```

History actions:

```text
Search properties
Filter by status
Open a saved property
Delete a saved property
Change a property's template
Create a new property
```

Opening a property:

```text
HistoryPropertyCard
  -> PropKitContext.openProperty()
  -> Loads saved data, images, caption, and template
  -> activeView becomes "kit"
```

## 9. SVG template generator flow

```text
User opens /converter
  -> app/converter/page.tsx
  -> components/converter/SvgConverterView.tsx
```

Input options:

```text
Paste raw SVG
Upload .svg or .txt file
Drag and drop an SVG file
Paste from clipboard
Load sample SVG
```

Generation flow:

```text
SvgConverterView
  -> POST /api/convert-svg
  -> app/api/convert-svg/route.ts
  -> Clean SVG attributes
  -> Convert SVG to React/TSX or another supported format
  -> Extract theme and accent colors
  -> Optional OpenRouter/OpenAI generation
  -> Return template metadata and SVG markup
  -> Save custom template in localStorage
```

Library flow:

```text
components/converter/SavedTemplatesLibrary.tsx
  -> Preview template
  -> Use template
  -> Copy SVG/template code
  -> Download SVG
  -> Delete template
```

## 10. Settings flow

```text
TopBar settings button
  -> components/SettingsModal.tsx
  -> PropKitContext.saveSettings()
  -> utils/storage.ts.saveStoredSettings()
```

Settings include:

```text
Naira-to-USD conversion rate
Custom brand logo
Instagram caption template
Optional OpenAI API key
Fixed company contact information
```

Settings are used by:

```text
components/kit/CaptionGeneratorCard.tsx
components/kit/MarketingKitStep.tsx
components/canvas/FlyerCanvas.tsx
app/api/convert-svg/route.ts
utils/extractor.ts
```

## 11. Complete tracked file map

### Root project files

```text
README.md
skills-lock.json
workflow.md
```

### Application routes and global styling

```text
template_generator/app/layout.tsx
template_generator/app/page.tsx
template_generator/app/globals.css
template_generator/app/favicon.ico
template_generator/app/dashboard/page.tsx
template_generator/app/new/page.tsx
template_generator/app/review/page.tsx
template_generator/app/history/page.tsx
template_generator/app/converter/page.tsx
template_generator/app/api/extract-brief/route.ts
template_generator/app/api/convert-svg/route.ts
```

### Top-level components

```text
template_generator/components/DashboardView.tsx
template_generator/components/FlyerCanvas.tsx
template_generator/components/HistoryView.tsx
template_generator/components/NewPropertyView.tsx
template_generator/components/ReviewAndKitView.tsx
template_generator/components/SettingsModal.tsx
template_generator/components/Sidebar.tsx
template_generator/components/SvgConverterView.tsx
template_generator/components/TemplateSelectorModal.tsx
template_generator/components/TopBar.tsx
```

### Layout components

```text
template_generator/components/layout/AppLayout.tsx
template_generator/components/layout/Sidebar.tsx
template_generator/components/layout/TopBar.tsx
```

### Dashboard components

```text
template_generator/components/dashboard/DashboardView.tsx
template_generator/components/dashboard/QuickStats.tsx
template_generator/components/dashboard/RecentPropertiesGrid.tsx
```

### New property components

```text
template_generator/components/new-property/NewPropertyView.tsx
template_generator/components/new-property/BriefInputTabs.tsx
template_generator/components/new-property/MediaDropzone.tsx
template_generator/components/new-property/ImageThumbnailGrid.tsx
template_generator/components/new-property/TemplateBannerCard.tsx
```

### Review and marketing kit components

```text
template_generator/components/kit/PropertyReviewStep.tsx
template_generator/components/kit/MarketingKitStep.tsx
template_generator/components/kit/CaptionGeneratorCard.tsx
template_generator/components/kit/BatchExportOffscreen.tsx
```

### Canvas components

```text
template_generator/components/canvas/FlyerCanvas.tsx
template_generator/components/canvas/CanvasInspectorToolbar.tsx
template_generator/components/canvas/CanvasSelectionOverlay.tsx
```

### History components

```text
template_generator/components/history/HistoryView.tsx
template_generator/components/history/HistoryFilterBar.tsx
template_generator/components/history/HistoryPropertyCard.tsx
```

### SVG converter components

```text
template_generator/components/converter/SvgConverterView.tsx
template_generator/components/converter/SvgUploader.tsx
template_generator/components/converter/SvgPreviewPane.tsx
template_generator/components/converter/SavedTemplatesLibrary.tsx
```

### State and hooks

```text
template_generator/context/PropKitContext.tsx
template_generator/hooks/useCanvasInteraction.ts
template_generator/hooks/useFlyerCustomization.ts
```

### Flyer templates

```text
template_generator/data/templates/bmi.tsx
template_generator/data/templates/eko.tsx
template_generator/data/templates/enose.tsx
template_generator/data/templates/index.ts
template_generator/data/templates/types.ts
```

### Types

```text
template_generator/types/propkit.ts
```

### Utilities

```text
template_generator/utils/constants.ts
template_generator/utils/documentParser.ts
template_generator/utils/extractor.ts
template_generator/utils/storage.ts
template_generator/utils/svgInjection.ts
template_generator/utils/svgParser.ts
template_generator/utils/templateLogos.ts
template_generator/utils/textWrap.ts
```

### Configuration and package files

```text
template_generator/package.json
template_generator/package-lock.json
template_generator/tsconfig.json
template_generator/next.config.ts
template_generator/postcss.config.mjs
template_generator/eslint.config.mjs
template_generator/template_generator.code-workspace
template_generator/.gitignore
```

### SVG source files

```text
template_generator/BMI Template SVG Code.txt
template_generator/Eko Lux Prop Template SVG Code.txt
template_generator/Enose Lux Prop Template SVG Code.txt
```

### Public assets

```text
template_generator/public/file.svg
template_generator/public/globe.svg
template_generator/public/next.svg
template_generator/public/vercel.svg
template_generator/public/window.svg
template_generator/public/templates/bmi_logo.png
template_generator/public/templates/eko_logo.png
template_generator/public/templates/enose_logo.png
```

## 12. Important relationships

```text
app/layout.tsx
  -> PropKitContext
  -> AppLayout

PropKitContext
  -> storage.ts
  -> extractor.ts
  -> constants.ts

NewPropertyView
  -> BriefInputTabs
  -> MediaDropzone
  -> ImageThumbnailGrid
  -> TemplateSelectorModal

ReviewAndKitView
  -> PropertyReviewStep
  -> MarketingKitStep
  -> BatchExportOffscreen
  -> TemplateSelectorModal
  -> useFlyerCustomization

MarketingKitStep
  -> FlyerCanvas
  -> CanvasInspectorToolbar
  -> CaptionGeneratorCard

SvgConverterView
  -> SvgUploader
  -> SvgPreviewPane
  -> SavedTemplatesLibrary
  -> /api/convert-svg
```

