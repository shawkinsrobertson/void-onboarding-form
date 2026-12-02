import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Your Story | Onboarding" },
    {
      name: "description",
      content: "Share a few details to make your experience your own.",
    },
  ];
}

export default function Home() {
  return <Welcome />;
}
