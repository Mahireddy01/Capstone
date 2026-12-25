import { Component } from 'react'

class ClassTimer extends Component {
  state = { seconds: 0 }

  componentDidMount() {
    console.log('Class: mounted')
    this.timer = setInterval(() => this.setState((s) => ({ seconds: s.seconds + 1 })), 1000)
  }

  componentDidUpdate() {
    console.log('Class: updated', this.state.seconds)
  }

  componentWillUnmount() {
    console.log('Class: will unmount')
    clearInterval(this.timer)
  }

  render() {
    return <p>Class timer: {this.state.seconds}s</p>
  }
}

export default ClassTimer
