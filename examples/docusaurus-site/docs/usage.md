# Usage

`remarkEscalidraw` processes both inline Excalidraw JSON and external `.excalidraw` file references inside `escalidraw`
and `excalidraw` code blocks.

## 1. Inline JSON Diagram

Define diagram elements directly in Markdown using Excalidraw JSON:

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

### Rendered Output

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

## 2. External File Import

Reference an `.excalidraw` file instead of embedding JSON. File paths resolve relative to the current Markdown file.

### Directive Syntax

````markdown
```escalidraw
file: ./diagrams/architecture.excalidraw
```
````

### JSON Directive Syntax

````markdown
```escalidraw
{"file": "./diagrams/architecture.excalidraw"}
```
````

### Rendered Output

```escalidraw
file: ./diagrams/architecture.excalidraw
```
