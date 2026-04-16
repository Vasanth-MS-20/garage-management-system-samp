import { useEffect, useState, type FormEvent } from "react";

type Customer = {
  id: number;
  name: string;
  phone: string;
}

const Customers = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const fetchCustomers = async () => {
    const res = await fetch("http://localhost:3000/customers");
    const data = await res.json();
    setCustomers(data);
  };

  useEffect(() => {
  const fetchCustomersData = async () => {
    const res = await fetch("http://localhost:3000/customers");
    const data = await res.json();
    setCustomers(data);
  };
    fetchCustomersData();
  }, []);

  const handleAdd = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name || phone.length !== 10) {
      alert("Enter valid details");
      return;
    }

    await fetch("http://localhost:3000/customers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone }),
    });

    setName("");
    setPhone("");
    fetchCustomers();
  };

  const handleDelete = async (id: number) => {
    await fetch(`http://localhost:3000/customers/${id}`, {
      method: "DELETE",
    });
    fetchCustomers();
  };

  return (
    <div className="container mt-4">
      <h3>Customers</h3>

      {/* Form */}
      <form className="row g-2 mb-3" onSubmit={handleAdd}>
        <div className="col-md-5">
          <input
            className="form-control"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="col-md-5">
          <input
            className="form-control"
            placeholder="Phone (10 digits)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div className="col-md-2">
          <button className="btn btn-dark w-100">Add</button>
        </div>
      </form>

      {/* Table */}
      <table className="table table-bordered shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.phone}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(c.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Customers;