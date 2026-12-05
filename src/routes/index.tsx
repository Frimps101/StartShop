import { Button } from '@base-ui/react/button'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div>
      Main Page <Link to='/products'></Link>
      <Button>Click me</Button>
    </div>
  )
}
