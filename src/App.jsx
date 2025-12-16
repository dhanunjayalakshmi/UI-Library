import Button from "./components/Button";
import ShowcaseCard from "./components/ShowcaseCard";
import Modal from "./components/Modal";
import Loader from "./components/Loader";
import Form from "./components/Form";
import { useState } from "react";
import Input from "./components/Input";
import Alert from "./components/Alert";
import Badge from "./components/Badge";
import Navbar from "./components/Navbar";
import Table from "./components/Table";

function App() {
  const [email, setEmail] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "status", label: "Status" },
  ];

  const data = [
    { name: "John Doe", email: "john@example.com", status: "Active" },
    { name: "Jane Smith", email: "jane@example.com", status: "Inactive" },
    { name: "Alex Ray", email: "alex@example.com", status: "Draft" },
  ];

  return (
    <>
      <Navbar />
      {/* <div className="p-6 max-w-4xl mx-auto space-y-10">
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
          <Button
            label="Show Success Alert"
            onClick={() => setShowAlert(true)}
          />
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

        <section>
          <h2 className="text-xl font-semibold mb-4">Table</h2>
          <Table columns={columns} data={data} />
        </section>
      </div> */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center text-primary mb-10">
          React UI Component Library
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ShowcaseCard title="Button">
            <Button label="Primary Button" />
          </ShowcaseCard>

          <ShowcaseCard title="Input">
            <Input
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              error={email && !email.includes("@") ? "Invalid email" : ""}
            />
          </ShowcaseCard>

          <ShowcaseCard title="Alert">
            <Button
              label="Show Success Alert"
              onClick={() => setShowAlert(true)}
            />
            {showAlert && (
              <Alert
                type="success"
                message="Operation completed successfully!"
              />
            )}
            {/* <Alert type="success" message="Success alert example" /> */}
          </ShowcaseCard>

          <ShowcaseCard title="Badge">
            <div className="flex gap-2 flex-wrap">
              <Badge status="active" label="Active" />
              <Badge status="inactive" label="Inactive" />
              <Badge status="draft" label="Draft" />
            </div>
          </ShowcaseCard>

          <ShowcaseCard title="Modal">
            <Modal />
          </ShowcaseCard>

          <ShowcaseCard title="Loader">
            <Loader />
          </ShowcaseCard>

          <ShowcaseCard title="Form">
            <Form />
          </ShowcaseCard>

          <ShowcaseCard title="Table">
            <Table columns={columns} data={data} />
          </ShowcaseCard>
        </div>
      </main>
    </>
  );
}

export default App;
