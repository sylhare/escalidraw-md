# Usage Guide

Learn how to create diagrams using inline JSON syntax or by importing external `.excalidraw` files.

## Supported Code Fence Languages

Both ````escalidraw and ````excalidraw code fences are automatically processed by `remarkEscalidraw`:

````markdown
```escalidraw
{ ... }
```
````

## Inline Diagrams

You can define diagram elements directly inside a Markdown code fence using Excalidraw JSON. An inline diagram requires an `elements` array with shapes such as rectangles, ellipses, text, arrows, and lines.

### Example Syntax

````markdown
```escalidraw
{
  "elements": [
    {
      "type": "rectangle",
      "x": 40,
      "y": 40,
      "width": 180,
      "height": 80,
      "strokeColor": "#2b8a3e",
      "backgroundColor": "#d3f9d8",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "roughness": 1
    },
    {
      "type": "text",
      "x": 65,
      "y": 70,
      "text": "Inline Service",
      "fontSize": 20,
      "fontFamily": 1,
      "strokeColor": "#2b8a3e"
    }
  ]
}
```
````

### Live Inline Diagram

The above code produces the following rendered SVG:

```escalidraw
{
  "elements": [
    {
      "id": "usage-rect-1",
      "type": "rectangle",
      "x": 40,
      "y": 40,
      "width": 180,
      "height": 80,
      "strokeColor": "#2b8a3e",
      "backgroundColor": "#d3f9d8",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "roughness": 1
    },
    {
      "id": "usage-text-1",
      "type": "text",
      "x": 65,
      "y": 70,
      "width": 130,
      "height": 25,
      "text": "Inline Service",
      "fontSize": 20,
      "fontFamily": 1,
      "strokeColor": "#2b8a3e"
    }
  ]
}
```

## External File Imports

For larger or reusable diagrams created in [Excalidraw](https://excalidraw.com), save the `.excalidraw` file in your repository and reference it using the file directive syntax:

````markdown
```escalidraw
{"file": "./architecture.excalidraw"}
```
````

File paths are resolved relative to the Markdown file containing the code block.

### Live File-Imported Diagram

Below is a live diagram rendered by importing `./diagrams/architecture.excalidraw`:

```escalidraw
{"file": "./diagrams/architecture.excalidraw"}
```

You can also visit the dedicated [File Import Demonstration](./diagrams/file-import.md) page to see the same diagram imported from the `diagrams/` folder with `{"file": "./architecture.excalidraw"}`.
