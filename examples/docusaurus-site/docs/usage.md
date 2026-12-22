# Usage

`remarkEscalidraw` processes `escalidraw` and `excalidraw` code blocks.

## Inline Diagrams

Provide an Excalidraw JSON object with an `elements` array:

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

### Rendered SVG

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

Reference `.excalidraw` files using a `file` property. Paths are relative to the markdown file:

````markdown
```escalidraw
{"file": "./diagrams/architecture.excalidraw"}
```
````

### Rendered SVG

```escalidraw
{"file": "./diagrams/architecture.excalidraw"}
```
