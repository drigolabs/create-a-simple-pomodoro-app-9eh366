import type { Route } from "./+types/home";

export function meta(_: Route.MetaArgs) {
  return [{ title: "scaffold-react" }];
}

export default function Home() {
  return (
    <main>
      <h1>Welcome</h1>
      <p>
        Edit <code>app/routes/home.tsx</code> to start, and read <code>README.md</code> for the
        scaffold rename checklist.
      </p>
    </main>
  );
}
