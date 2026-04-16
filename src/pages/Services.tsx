import { useEffect, useState, type FormEvent } from "react";

type Service = {
  id: number;
  description: string;
  vehicleId: number;
  status: string;
}

const Services = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [desc, setDesc] = useState("");

  const fetchServices = async () => {
    const res = await fetch("http://localhost:3000/services");
    const data = await res.json();
    setServices(data);
  };

  useEffect(() => {
  const fetchServicesData = async () => {
    const res = await fetch("http://localhost:3000/services");
    const data = await res.json();
    setServices(data);
  };
    fetchServicesData();
  }, []);

  const handleAdd = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!desc) {
      alert("Enter service description");
      return;
    }

    await fetch("http://localhost:3000/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description: desc, status: "pending" }),
    });

    setDesc("");
    fetchServices();
  };

  return (
    <div className="container mt-4">
      <h3>Service Requests</h3>

      <form className="row g-2 mb-3" onSubmit={handleAdd}>
        <div className="col-md-10">
          <input
            className="form-control"
            placeholder="Service Description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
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
            <th>Description</th>
            <th>Vehicle-Id</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {services.map((s) => (
            <tr key={s.id}>
              <td>{s.description}</td>
              <td>{s.vehicleId}</td>
              <td>
                <span className="badge bg-warning text-dark">
                  {s.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Services;