import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Container from "../components/ui/Container";
import Loader from "../components/ui/Loader";
import EmptyState from "../components/ui/EmptyState";
import { useState } from "react";
import Modal from "../components/ui/Modal";
export default function Playground() {
    const [open, setOpen] = useState(false);
  return (
    <Container className="py-16 space-y-12">

      <h1 className="text-4xl font-bold">
        WedNest UI Playground
      </h1>

      {/* Buttons */}

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          Buttons
        </h2>

        <div className="flex flex-wrap gap-4">
          <Button>Primary</Button>

          <Button variant="secondary">
            Secondary
          </Button>

          <Button variant="ghost">
            Ghost
          </Button>

          <Button loading>
            Loading
          </Button>
        </div>
      </section>

      {/* Input */}

      <section className="space-y-4">

        <h2 className="text-2xl font-semibold">
          Input
        </h2>

        <Input
          label="Email"
          placeholder="Enter your email"
        />

      </section>

      {/* Badge */}

      <section className="space-y-4">

        <h2 className="text-2xl font-semibold">
          Badge
        </h2>

        <Badge>
          Featured
        </Badge>

      </section>

      {/* Card */}

      <section className="space-y-4">

        <h2 className="text-2xl font-semibold">
          Card
        </h2>

        <Card className="p-6">

          <h3 className="text-xl font-bold">
            Sample Card
          </h3>

          <p className="mt-2 text-gray-500">
            This card is part of our design system.
          </p>

        </Card>

      </section>
    <section className="space-y-4">

  <h2 className="text-2xl font-semibold">
    Loader
  </h2>

  <div className="flex items-center gap-8">

    <Loader size="sm" />

    <Loader size="md" />

    <Loader size="lg" />

  </div>

</section>
<section className="space-y-4">

  <h2 className="text-2xl font-semibold">
    Empty State
  </h2>

  <EmptyState
    title="No Wedding Posts Yet"
    description="Be the first couple to share your beautiful wedding memories with the community."
    buttonText="Create First Post"
  />

</section>
{/* Modal */}

<section className="space-y-4">

  <h2 className="text-2xl font-semibold">
    Modal
  </h2>

  <Button onClick={() => setOpen(true)}>
    Open Modal
  </Button>

  <Modal
    open={open}
    onClose={() => setOpen(false)}
    title="Welcome to WedNest"
  >
    <p className="text-gray-600">
      This is our reusable modal component.
    </p>
  </Modal>

</section>
    </Container>
  );
}