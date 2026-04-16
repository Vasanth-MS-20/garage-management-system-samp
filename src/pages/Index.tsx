/* eslint-disable @typescript-eslint/no-explicit-any */
import type { RootState } from "@/app/store";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

interface MetricCardProps {
  title: string;
  value: number | string;
  icon: string;
  bgColor: string;
}

type Vehicles = {
  id: number
  customerId: number
  model: string
  number: string
}

type Services = {
  id: number
  vehicleId: number
  description: string
  status: string
  date: string
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  icon,
  bgColor,
}) => (
  <div className={`card text-white mb-3 ${bgColor}`}>
    <div className="card-body">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h5 className="card-title">{title}</h5>
          <p className="card-text fs-3">{value}</p>
        </div>
        <i className={`fas ${icon} fa-3x`}></i>
      </div>
    </div>
  </div>
);

const Index = () => {
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);

  const [metrics, setMetrics] = useState({
    users: 0,
    customers: 0,
    vehicles: 0,
    services: 0,
  });
  const [servicesByVehicleType, setServicesByVehicleType] = useState<any>({ labels: [], datasets: [] });
  const [monthlyServices, setMonthlyServices] = useState<any>({ labels: [], datasets: [] });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, customersRes, vehiclesRes, servicesRes] = await
          Promise.all([
            fetch("http://localhost:3000/users"),
            fetch("http://localhost:3000/customers"),
            fetch("http://localhost:3000/vehicles"),
            fetch("http://localhost:3000/services"),
          ]);

        const users = await usersRes.json();
        const customers = await customersRes.json();
        const vehicles = await vehiclesRes.json();
        const services = await servicesRes.json();

        setMetrics({
          users: users.length,
          customers: customers.length,
          vehicles: vehicles.length,
          services: services.length,
        });

        // Sample Chart Data: Services by Vehicle Type (Doughnut)
        const vehicleTypes: { [key: string]: number } = services.reduce(
          (acc: { [key: string]: number }, service: Services) => {
            const vehicle = vehicles.find(
              (v: Vehicles) => v.id === service.vehicleId
            );
            if (vehicle) {
              acc[vehicle.type] = (acc[vehicle.type] || 0) + 1;
            }
            return acc;
          },
          {}
        );
        setServicesByVehicleType({
          labels: Object.keys(vehicleTypes),
          datasets: [
            {
              data: Object.values(vehicleTypes),
              backgroundColor: [
                "#FF6384",
                "#36A2EB",
                "#FFCE56",
                "#4BC0C0",
              ],
              hoverBackgroundColor: [
                "#FF6384",
                "#36A2EB",
                "#FFCE56",
                "#4BC0C0",
              ],
            },
          ],
        });

        // Sample Chart Data: Monthly Services (Bar)
        const monthlyData: { [key: string]: number } = services.reduce(
          (acc: { [key: string]: number }, service: Services) => {
            const month = new Date(service?.date).toLocaleString("default", {
              month: "short",
            });
            acc[month] = (acc[month] || 0) + 1;
            return acc;
          },
          {}
        );
        setMonthlyServices({
          labels: Object.keys(monthlyData),
          datasets: [
            {
              label: "Services",
              data: Object.values(monthlyData),
              backgroundColor: "rgba(75, 192, 192, 0.6)",
              borderColor: "rgba(75, 192, 192, 1)",
              borderWidth: 1,
            },
          ],
        });
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };
    fetchData();
  }, []);


  return (
    <div className="container-fluid mt-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="text-primary">Garage Management Dashboard</h3>
      </div>

      {/* Welcome */}
      <div className="alert alert-success d-flex justify-content-between align-items-center">
        <span>
          Welcome, <strong>{user?.fullName as string}</strong> ({user?.role})
        </span>
        <span>
          <i className="fas fa-user-circle me-2"></i>
          {new Date().toLocaleDateString()}
        </span>
      </div>

      {/* Metrics Cards */}
      <div className="row g-4 mb-4">
        <div className="col-lg-3 col-md-6">
          <MetricCard
            title="Total Users"
            value={metrics.users}
            icon="fa-users"
            bgColor="bg-info"
          />
        </div>
        <div className="col-lg-3 col-md-6">
          <MetricCard
            title="Total Customers"
            value={metrics.customers}
            icon="fa-user-tie"
            bgColor="bg-success"
          />
        </div>
        <div className="col-lg-3 col-md-6">
          <MetricCard
            title="Total Vehicles"
            value={metrics.vehicles}
            icon="fa-car"
            bgColor="bg-warning"
          />
        </div>
        <div className="col-lg-3 col-md-6">
          <MetricCard
            title="Total Services"
            value={metrics.services}
            icon="fa-wrench"
            bgColor="bg-danger"
          />
        </div>
      </div>

      {/* Charts and Quick Access */}
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card shadow-sm h-100">
            <div className="card-header bg-primary text-white">
              Services by Vehicle Type
            </div>
            <div className="card-body d-flex justify-content-center align-items-center">
              {metrics.services > 0 ? (
                <Doughnut data={servicesByVehicleType} />
              ) : (
                <p>No service data available for chart.</p>
              )}
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="card shadow-sm h-100">
            <div className="card-header bg-primary text-white">
              Monthly Services Overview
            </div>
            <div className="card-body d-flex justify-content-center align-items-center">
              {metrics.services > 0 ? (
                <Bar data={monthlyServices} />
              ) : (
                <p>No service data available for chart.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Access Cards */}
      <div className="row g-4 mt-4">
        <div className="col-md-4">
          <div className="card shadow-sm h-100 btn btn-light text-start"
               onClick={() => navigate("/customers")}>
            <div className="card-body">
              <h5 className="card-title text-primary">Customers</h5>
              <p className="card-text">Manage all customers and their details.</p>
              <i className="fas fa-arrow-circle-right text-muted"></i>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100 btn btn-light text-start"
               onClick={() => navigate("/vehicles")}>
            <div className="card-body">
              <h5 className="card-title text-primary">Vehicles</h5>
              <p className="card-text">Oversee all vehicles and their service history.</p>
              <i className="fas fa-arrow-circle-right text-muted"></i>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100 btn btn-light text-start"
               onClick={() => navigate("/services")}>
            <div className="card-body">
              <h5 className="card-title text-primary">Services</h5>
              <p className="card-text">Track and manage service requests and their status.</p>
              <i className="fas fa-arrow-circle-right text-muted"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;