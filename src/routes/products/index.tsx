import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/products/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      Hello products!

      <Link to="/products/{$id}" params={{ id: '1' }}> Go to product details page</Link>
    </div>
  )
}
