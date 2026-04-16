import { useEffect, useState, type FormEvent } from "react";

type Vehicle = {
  id: number;
  customerId: number;
  model: string;
  number: string;
}

const Vehicles = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [model, setModel] = useState("");
  const [number, setNumber] = useState("");

  const fetchVehicles = async () => {
    const res = await fetch("http://localhost:3000/vehicles");
    const data = await res.json();
    setVehicles(data);
  };

  useEffect(() => {
  const fetchVehiclesData = async () => {
    const res = await fetch("http://localhost:3000/vehicles");
    const data = await res.json();
    setVehicles(data);
  };
    fetchVehiclesData();
  }, []);

  const handleAdd = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!model || !number) {
      alert("Fill all fields");
      return;
    }

    await fetch("http://localhost:3000/vehicles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model, number }),
    });

    setModel("");
    setNumber("");
    fetchVehicles();
  };

  return (
    <div className="container mt-4">
      <h3>Vehicles</h3>

      <form className="row g-2 mb-3" onSubmit={handleAdd}>
        <div className="col-md-5">
          <input
            className="form-control"
            placeholder="Model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            required
          />
        </div>

        <div className="col-md-5">
          <input
            className="form-control"
            placeholder="Vehicle Number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            required
          />
        </div>

        <div className="col-md-2">
          <button className="btn btn-dark w-100">Add</button>
        </div>
      </form>

      <table className="table table-bordered shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>Model</th>
            <th>Number</th>
          </tr>
        </thead>

        <tbody>
          {vehicles.map((v) => (
            <tr key={v.id}>
              <td>{v.model}</td>
              <td>{v.number}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Vehicles;