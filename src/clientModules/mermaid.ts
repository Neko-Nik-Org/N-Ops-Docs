// Mermaid calls selection.transition() when the mouse leaves a diagram node. The "d3" bundle is marked
// side-effect free, so the dev build drops d3-transition, which adds that method. Load it explicitly.
import 'd3-transition';
