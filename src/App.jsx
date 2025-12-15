import Button from "./components/Button";
import Card from "./components/Card";
import Modal from "./components/Modal";
import Loader from "./components/Loader";
import Form from "./components/Form";
import { useState } from "react";
import Input from "./components/Input";
import Alert from "./components/Alert";
import Badge from "./components/Badge";

function App() {
  const [email, setEmail] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-10">
      <h1 className="text-3xl font-bold text-center text-primary">
        React UI Component Library
      </h1>

      <section>
        <h2 className="text-xl font-semibold mb-4">Input</h2>
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          helper="We’ll never share your email."
          error={email && !email.includes("@") ? "Invalid email" : ""}
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold mb-4">Alert</h2>
        <Button label="Show Success Alert" onClick={() => setShowAlert(true)} />
        {showAlert && (
          <Alert type="success" message="Operation completed successfully!" />
        )}
      </section>

      <section className="space-x-2">
        <h2 className="text-xl font-semibold mb-4">Badges</h2>
        <Badge status="active" label="Active" />
        <Badge status="inactive" label="Inactive" />
        <Badge status="draft" label="Draft" />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Buttons</h2>
        <Button label="Primary Button" />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Card Component</h2>
        <Card
          title="Sample Card"
          description="This is a reusable card component."
        />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Modal Component</h2>
        <Modal />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Loader Component</h2>
        <Loader />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Form Component</h2>
        <Form />
      </section>
    </div>
  );
}

export default App;
