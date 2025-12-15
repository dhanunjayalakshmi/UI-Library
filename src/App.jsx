import Button from "./components/Button";
import Card from "./components/Card";
import Modal from "./components/Modal";
import Loader from "./components/Loader";
import Form from "./components/Form";

function App() {
  return (
    <div className="p-6 max-w-4xl mx-auto space-y-10">
      <h1 className="text-3xl font-bold text-center text-primary">
        React UI Component Library
      </h1>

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
