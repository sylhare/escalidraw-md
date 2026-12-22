# Shapes & Styles

This guide showcases Escalidraw element types, fill styles, stroke options,
and complex architectural diagrams rendered both from external files and inline JSON.

## 1. Shape Types

Supported shapes include rectangles, rounded rectangles, ellipses, diamonds, lines, arrows, and text.

```escalidraw
{
  "elements": [
    {
      "id": "shape-rect",
      "type": "rectangle",
      "x": 30,
      "y": 30,
      "width": 110,
      "height": 70,
      "strokeColor": "#1971c2",
      "backgroundColor": "#e7f5ff",
      "fillStyle": "solid",
      "strokeWidth": 2
    },
    {
      "id": "shape-rect-label",
      "type": "text",
      "x": 45,
      "y": 55,
      "text": "Rectangle",
      "fontSize": 15,
      "fontFamily": 1,
      "strokeColor": "#1864ab"
    },
    {
      "id": "shape-round-rect",
      "type": "rectangle",
      "x": 170,
      "y": 30,
      "width": 120,
      "height": 70,
      "strokeColor": "#2b8a3e",
      "backgroundColor": "#d3f9d8",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "roundness": { "type": 3 }
    },
    {
      "id": "shape-round-label",
      "type": "text",
      "x": 190,
      "y": 55,
      "text": "Rounded",
      "fontSize": 15,
      "fontFamily": 1,
      "strokeColor": "#2b8a3e"
    },
    {
      "id": "shape-ellipse",
      "type": "ellipse",
      "x": 320,
      "y": 30,
      "width": 110,
      "height": 70,
      "strokeColor": "#e67700",
      "backgroundColor": "#ffe8cc",
      "fillStyle": "solid",
      "strokeWidth": 2
    },
    {
      "id": "shape-ellipse-label",
      "type": "text",
      "x": 350,
      "y": 55,
      "text": "Ellipse",
      "fontSize": 15,
      "fontFamily": 1,
      "strokeColor": "#d9480f"
    },
    {
      "id": "shape-diamond",
      "type": "diamond",
      "x": 460,
      "y": 25,
      "width": 110,
      "height": 80,
      "strokeColor": "#ae3ec9",
      "backgroundColor": "#f3d9fa",
      "fillStyle": "solid",
      "strokeWidth": 2
    },
    {
      "id": "shape-diamond-label",
      "type": "text",
      "x": 485,
      "y": 55,
      "text": "Decision",
      "fontSize": 15,
      "fontFamily": 1,
      "strokeColor": "#862e9c"
    }
  ]
}
```

## 2. Fill Styles

Escalidraw supports `solid`, `hachure`, `cross-hatch`, `dots`, and `zigzag` patterns.

```escalidraw
{
  "elements": [
    {
      "id": "fill-solid",
      "type": "rectangle",
      "x": 20,
      "y": 20,
      "width": 100,
      "height": 70,
      "strokeColor": "#1971c2",
      "backgroundColor": "#d0ebff",
      "fillStyle": "solid",
      "strokeWidth": 2
    },
    {
      "id": "txt-solid",
      "type": "text",
      "x": 45,
      "y": 45,
      "text": "solid",
      "fontSize": 16,
      "fontFamily": 1,
      "strokeColor": "#1864ab"
    },
    {
      "id": "fill-hachure",
      "type": "rectangle",
      "x": 140,
      "y": 20,
      "width": 100,
      "height": 70,
      "strokeColor": "#2b8a3e",
      "backgroundColor": "#d3f9d8",
      "fillStyle": "hachure",
      "strokeWidth": 2
    },
    {
      "id": "txt-hachure",
      "type": "text",
      "x": 155,
      "y": 45,
      "text": "hachure",
      "fontSize": 16,
      "fontFamily": 1,
      "strokeColor": "#2b8a3e"
    },
    {
      "id": "fill-cross",
      "type": "rectangle",
      "x": 260,
      "y": 20,
      "width": 110,
      "height": 70,
      "strokeColor": "#e67700",
      "backgroundColor": "#ffe8cc",
      "fillStyle": "cross-hatch",
      "strokeWidth": 2
    },
    {
      "id": "txt-cross",
      "type": "text",
      "x": 270,
      "y": 45,
      "text": "cross-hatch",
      "fontSize": 15,
      "fontFamily": 1,
      "strokeColor": "#d9480f"
    },
    {
      "id": "fill-dots",
      "type": "rectangle",
      "x": 390,
      "y": 20,
      "width": 100,
      "height": 70,
      "strokeColor": "#ae3ec9",
      "backgroundColor": "#f3d9fa",
      "fillStyle": "dots",
      "strokeWidth": 2
    },
    {
      "id": "txt-dots",
      "type": "text",
      "x": 420,
      "y": 45,
      "text": "dots",
      "fontSize": 16,
      "fontFamily": 1,
      "strokeColor": "#862e9c"
    },
    {
      "id": "fill-zigzag",
      "type": "rectangle",
      "x": 510,
      "y": 20,
      "width": 100,
      "height": 70,
      "strokeColor": "#c92a2a",
      "backgroundColor": "#ffe3e3",
      "fillStyle": "zigzag",
      "strokeWidth": 2
    },
    {
      "id": "txt-zigzag",
      "type": "text",
      "x": 535,
      "y": 45,
      "text": "zigzag",
      "fontSize": 16,
      "fontFamily": 1,
      "strokeColor": "#c92a2a"
    }
  ]
}
```

## 3. Stroke Styles & Roughness

Configure strokes as `solid`, `dashed`, or `dotted`, with roughness from 0 (clean architectural) to 2 (sketchy).

```escalidraw
{
  "elements": [
    {
      "id": "stroke-clean",
      "type": "rectangle",
      "x": 30,
      "y": 20,
      "width": 160,
      "height": 70,
      "strokeColor": "#1971c2",
      "backgroundColor": "#e7f5ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 0
    },
    {
      "id": "txt-clean",
      "type": "text",
      "x": 45,
      "y": 45,
      "text": "Solid (roughness 0)",
      "fontSize": 14,
      "fontFamily": 2,
      "strokeColor": "#1864ab"
    },
    {
      "id": "stroke-dashed",
      "type": "rectangle",
      "x": 220,
      "y": 20,
      "width": 160,
      "height": 70,
      "strokeColor": "#2b8a3e",
      "backgroundColor": "#d3f9d8",
      "fillStyle": "hachure",
      "strokeWidth": 2,
      "strokeStyle": "dashed",
      "roughness": 1
    },
    {
      "id": "txt-dashed",
      "type": "text",
      "x": 235,
      "y": 45,
      "text": "Dashed (roughness 1)",
      "fontSize": 14,
      "fontFamily": 1,
      "strokeColor": "#2b8a3e"
    },
    {
      "id": "stroke-dotted",
      "type": "rectangle",
      "x": 410,
      "y": 20,
      "width": 160,
      "height": 70,
      "strokeColor": "#d9480f",
      "backgroundColor": "#fff3bf",
      "fillStyle": "cross-hatch",
      "strokeWidth": 2,
      "strokeStyle": "dotted",
      "roughness": 2
    },
    {
      "id": "txt-dotted",
      "type": "text",
      "x": 425,
      "y": 45,
      "text": "Dotted (roughness 2)",
      "fontSize": 14,
      "fontFamily": 3,
      "strokeColor": "#d9480f"
    }
  ]
}
```

## 4. Complex Diagram (File Import)

This diagram is loaded from an external file (`file: ./complex-architecture.excalidraw`):

```escalidraw
file: ./complex-architecture.excalidraw
```

## 5. Complex Architecture (Inline JSON)

This multi-tiered architecture is embedded directly as inline JSON:

```escalidraw
{
  "elements": [
    {
      "id": "client-box",
      "type": "rectangle",
      "x": 30,
      "y": 100,
      "width": 140,
      "height": 70,
      "strokeColor": "#1971c2",
      "backgroundColor": "#e7f5ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "roundness": { "type": 3 }
    },
    {
      "id": "client-text",
      "type": "text",
      "x": 55,
      "y": 125,
      "text": "Web Client",
      "fontSize": 18,
      "fontFamily": 1,
      "strokeColor": "#1864ab"
    },
    {
      "id": "arrow-client-gw",
      "type": "arrow",
      "x": 170,
      "y": 135,
      "width": 80,
      "height": 0,
      "points": [[0, 0], [80, 0]],
      "strokeColor": "#495057",
      "strokeWidth": 2,
      "endArrowhead": "arrow"
    },
    {
      "id": "gateway-box",
      "type": "diamond",
      "x": 250,
      "y": 80,
      "width": 130,
      "height": 110,
      "strokeColor": "#f08c00",
      "backgroundColor": "#fff3bf",
      "fillStyle": "hachure",
      "strokeWidth": 2
    },
    {
      "id": "gateway-text",
      "type": "text",
      "x": 275,
      "y": 125,
      "text": "Gateway",
      "fontSize": 18,
      "fontFamily": 1,
      "strokeColor": "#d9480f"
    },
    {
      "id": "arrow-gw-service-a",
      "type": "arrow",
      "x": 380,
      "y": 120,
      "width": 70,
      "height": -50,
      "points": [[0, 0], [40, -50], [70, -50]],
      "strokeColor": "#495057",
      "strokeWidth": 2,
      "endArrowhead": "arrow"
    },
    {
      "id": "arrow-gw-service-b",
      "type": "arrow",
      "x": 380,
      "y": 150,
      "width": 70,
      "height": 50,
      "points": [[0, 0], [40, 50], [70, 50]],
      "strokeColor": "#495057",
      "strokeWidth": 2,
      "endArrowhead": "arrow"
    },
    {
      "id": "service-a-box",
      "type": "rectangle",
      "x": 450,
      "y": 40,
      "width": 150,
      "height": 60,
      "strokeColor": "#2b8a3e",
      "backgroundColor": "#d3f9d8",
      "fillStyle": "dots",
      "strokeWidth": 2,
      "roundness": { "type": 3 }
    },
    {
      "id": "service-a-text",
      "type": "text",
      "x": 475,
      "y": 60,
      "text": "Auth Service",
      "fontSize": 16,
      "fontFamily": 1,
      "strokeColor": "#2b8a3e"
    },
    {
      "id": "service-b-box",
      "type": "rectangle",
      "x": 450,
      "y": 170,
      "width": 150,
      "height": 60,
      "strokeColor": "#2b8a3e",
      "backgroundColor": "#d3f9d8",
      "fillStyle": "cross-hatch",
      "strokeWidth": 2,
      "roundness": { "type": 3 }
    },
    {
      "id": "service-b-text",
      "type": "text",
      "x": 470,
      "y": 190,
      "text": "Order Service",
      "fontSize": 16,
      "fontFamily": 1,
      "strokeColor": "#2b8a3e"
    },
    {
      "id": "arrow-a-db",
      "type": "arrow",
      "x": 600,
      "y": 70,
      "width": 70,
      "height": 35,
      "points": [[0, 0], [40, 35], [70, 35]],
      "strokeColor": "#868e96",
      "strokeStyle": "dashed",
      "strokeWidth": 2,
      "endArrowhead": "arrow"
    },
    {
      "id": "arrow-b-db",
      "type": "arrow",
      "x": 600,
      "y": 200,
      "width": 70,
      "height": -35,
      "points": [[0, 0], [40, -35], [70, -35]],
      "strokeColor": "#868e96",
      "strokeStyle": "dashed",
      "strokeWidth": 2,
      "endArrowhead": "arrow"
    },
    {
      "id": "db-box",
      "type": "ellipse",
      "x": 670,
      "y": 90,
      "width": 120,
      "height": 80,
      "strokeColor": "#ae3ec9",
      "backgroundColor": "#f3d9fa",
      "fillStyle": "zigzag",
      "strokeWidth": 2
    },
    {
      "id": "db-text",
      "type": "text",
      "x": 695,
      "y": 120,
      "text": "Database",
      "fontSize": 16,
      "fontFamily": 3,
      "strokeColor": "#862e9c"
    }
  ]
}
```
