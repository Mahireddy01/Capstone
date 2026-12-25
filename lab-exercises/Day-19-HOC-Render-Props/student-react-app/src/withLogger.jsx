import { useEffect } from 'react'

function withLogger(Wrapped) {
  function WithLogger(props) {
    const name = Wrapped.name

    useEffect(() => {
      console.log(`${name} mounted with props`, props)
      return () => console.log(`${name} unmounted`)
    }, [])

    return <Wrapped {...props} />
  }
  return WithLogger
}

export default withLogger
