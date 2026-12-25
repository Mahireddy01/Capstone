# Day 19: Higher-Order Components and Render Props

- withLogger wraps StudentList and CourseList and logs mount and unmount.
- MouseTracker shares mouse position through a render prop.

| Pattern | How it works | Use it when |
|---------|--------------|-------------|
| Normal component | Takes props and renders UI | The behaviour belongs to one component |
| Higher-order component | A function that takes a component and returns a new one | The same behaviour is added to several components |
| Render props | A function prop decides what to render | A component shares data but not the layout |

Custom hooks are now the usual way to share this kind of logic.
