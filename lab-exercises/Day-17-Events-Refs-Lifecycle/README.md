# Day 17: Events, Refs and Lifecycle

- Events: onClick, onChange, onSubmit.
- useRef: focus an input, read its value, change a DOM element.

| Class method | Hook equivalent |
|--------------|-----------------|
| componentDidMount | useEffect with [] |
| componentDidUpdate | useEffect with dependencies (it also runs on mount) |
| componentWillUnmount | the function returned by useEffect |

In development, StrictMode mounts components twice, so mount logs repeat.
