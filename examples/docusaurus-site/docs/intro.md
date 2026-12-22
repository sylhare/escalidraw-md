# Introduction

**Escalidraw Markdown for Docusaurus** (`docusaurus-plugin-escalidraw`) enables you to author and embed rich, hand-drawn Excalidraw diagrams directly within your Markdown and MDX documentation.

## What It Does

The plugin integrates seamlessly with Docusaurus and the Unified / Remark ecosystem to compile your diagrams at build time:

- **Build-Time SVG Compilation**: Compiles Excalidraw diagrams (supporting both `escalidraw` and `excalidraw` code blocks) directly to static, accessible SVGs during site generation.
- **Zero-Client Bundle**: The RoughJS rendering engine and Excalidraw runtime are never sent to the client browser, keeping your frontend bundle lightweight.
- **Zero Layout Shift (CLS)**: Inline SVGs are pre-rendered directly into the generated HTML with exact `viewBox` dimensions, preventing layout reflows and content shifts.
- **Embedded Fonts**: Hand-drawn typefaces (Virgil and Excalifont) are embedded directly into SVGs, ensuring diagrams look identical across all devices and operating systems without external font dependencies.
- **Seamless Dark and Light Mode Support**: Responsive CSS variables adapt diagram stroke, fill, and background colors dynamically when users toggle Docusaurus color modes.

## Live Inline Diagram

Here is an inline diagram rendered using an `escalidraw` code fence:

```escalidraw
{
  "elements": [
    {
      "id": "intro-rect-1",
      "type": "rectangle",
      "x": 60,
      "y": 60,
      "width": 240,
      "height": 100,
      "strokeColor": "#1971c2",
      "backgroundColor": "#e7f5ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "roughness": 1
    },
    {
      "id": "intro-text-1",
      "type": "text",
      "x": 85,
      "y": 95,
      "width": 190,
      "height": 30,
      "text": "Hello Escalidraw!",
      "fontSize": 22,
      "fontFamily": 1,
      "strokeColor": "#1864ab"
    }
  ]
}
```

## Next Steps

- Follow the [Installation](./installation.md) guide to add the plugin to your project.
- Configure remark and plugin settings in [Configuration](./configuration.md).
- Explore diagram authoring syntax and external file imports in [Usage](./usage.md).
