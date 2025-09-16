import { useEffect, useState } from "react";
import { useAuthContext } from "../context/AuthContext";

export default function AdminPanel() {
  const { getAllTestimonials, updateTestimonialStatus, deleteTestimonial } = useAuthContext();
  const [testimonials, setTestimonials] = useState([]);

  const fetchData = async () => {
    const data = await getAllTestimonials();
    setTestimonials(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdate = async (id, status) => {
    await updateTestimonialStatus(id, status);
    fetchData();
  };

  const handleDelete = async (id) => {
    await deleteTestimonial(id);
    fetchData();
  };

  const renderStatusBadge = (status) => {
    if (status === "Approved") {
      return <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-semibold">Approved</span>;
    } else if (status === "Rejected") {
      return <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-semibold">Rejected</span>;
    } else {
      return <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-sm font-semibold">Pending</span>;
    }
  };

  const renderActions = (testimonial) => {
    if (testimonial.status === "Pending") {
      return (
        <>
          <button
            onClick={() => handleUpdate(testimonial._id, "Approved")}
            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg shadow-sm transition-all"
          >
            Approve
          </button>
          <button
            onClick={() => handleUpdate(testimonial._id, "Rejected")}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg shadow-sm transition-all"
          >
            Reject
          </button>
          <button
            onClick={() => handleDelete(testimonial._id)}
            className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-lg shadow-sm transition-all"
          >
            Delete
          </button>
        </>
      );
    } else if (testimonial.status === "Approved") {
      return (
        <button
          onClick={() => handleDelete(testimonial._id)}
          className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-lg shadow-sm transition-all"
        >
          Delete
        </button>
      );
    } else if (testimonial.status === "Rejected") {
      return (
        <button
          onClick={() => handleDelete(testimonial._id)}
          className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-lg shadow-sm transition-all"
        >
          Delete
        </button>
      );
    }
  };

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">Admin Panel</h2>

      {testimonials.length === 0 ? (
        <p className="text-gray-600">No testimonials submitted yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow-md divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Name</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Title</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {testimonials.map((t) => (
                <tr key={t._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-gray-700">{t.fullName}</td>
                  <td className="px-4 py-3 text-gray-700">{t.title}</td>
                  <td className="px-4 py-3">{renderStatusBadge(t.status)}</td>
                  <td className="px-4 py-3 flex flex-wrap gap-2">{renderActions(t)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
