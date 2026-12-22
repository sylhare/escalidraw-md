# Introduction

`@sylhare/docusaurus-plugin-escalidraw` renders Excalidraw diagrams as inline SVG elements at build time in Docusaurus
Markdown and MDX.

## Features

- **Build-time rendering**: Compiles `escalidraw` and `excalidraw` code blocks into SVG during site build.
- **No client runtime**: Excalidraw and RoughJS libraries run only during build.
- **Embedded fonts**: Virgil and Excalifont glyphs are embedded directly in generated SVGs.
- **Theme support**: Adapts diagram colors to Docusaurus light and dark modes via CSS variables.

## Example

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
