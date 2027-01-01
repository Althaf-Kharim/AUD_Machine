import { redirect } from "next/navigation";

// Old "Book a demo" links now lead to the consultation form.
export default function BookADemo() {
  redirect("/contact");
}
