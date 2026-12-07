import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div>
      Main Page <Link to='/products'></Link>
      <Button>Click me</Button>
    </div>
  )
}
