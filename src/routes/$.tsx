import { createFileRoute } from "@tanstack/react-router";
import { Interior } from "@/components/site/interior";
import { Shell } from "@/components/site/shell";

export const Route = createFileRoute("/$")({
  component: Splat,
});

function Splat() {
  return (
    <Shell>
      <Interior />
    </Shell>
  );
}
