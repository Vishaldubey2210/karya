import { redirect } from 'next/navigation'

export default function EnterprisePage() {
  redirect('/contact?type=enterprise')
}
