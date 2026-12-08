import { redirect } from 'next/navigation';

export default function GrocerySingularRedirectPage() {
  redirect('/healthy-foods/groceries');
}
