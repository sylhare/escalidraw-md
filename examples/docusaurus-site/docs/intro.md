# Introduction

Welcome to the Escalidraw Docusaurus demo. This site demonstrates how Excalidraw diagrams can be seamlessly embedded in Markdown documentation.

## Inline Diagram

Below is an inline Excalidraw diagram rendered using the `escalidraw` code fence:

```escalidraw
{
  "elements": [
    {
      "id": "intro-rect-1",
      "type": "rectangle",
      "x": 60,
      "y": 60,
      "width": 180,
      "height": 90,
      "strokeColor": "#1e88e5",
      "backgroundColor": "#bbdefb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "roughness": 1
    },
    {
      "id": "intro-text-1",
      "type": "text",
      "x": 90,
      "y": 95,
      "width": 120,
      "height": 25,
      "text": "Inline Diagram",
      "fontSize": 20,
      "fontFamily": 1,
      "strokeColor": "#0d47a1"
    }
  ]
}
```

Check out the [File Import Diagram](./diagrams/file-import.md) page to see external diagram file resolution in action.
