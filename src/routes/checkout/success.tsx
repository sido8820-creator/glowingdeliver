import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/success')({
  loader: () => { throw redirect({ to: '/' }) },
  component: () => null,
})
