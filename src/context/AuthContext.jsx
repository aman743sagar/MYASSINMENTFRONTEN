import { createContext, useContext, useState } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(
    localStorage.getItem("isAdmin") === "true"
  );

  const api = axios.create({
    baseURL: "http://localhost:9000",
  });


  const login = async (email, password) => {
    try {
      const res = await api.post("/admin/login", { email, password });
      if (res.data.success) {
        localStorage.setItem("isAdmin", "true");
        setIsAdmin(true);
        return { success: true };
      }
    } catch {
      return { success: false, message: "Invalid credentials" };
    }
  };

  const logout = () => {
    localStorage.removeItem("isAdmin");
    setIsAdmin(false);
  };

 
  const submitTestimonial = async (formData) => {
    const form = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== null) form.append(key, value);
    });

    return api.post("/testimonial/createTestimonial", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  };

  const getApprovedTestimonials = async () => {
    const res = await api.get("/testimonial/getTestimonial");
    return res.data;
  };

  const getTestimonialById = async (id) => {
    const res = await api.get(`/testimonial/getTestimonial/${id}`);
    return res.data;
  };

 
  const getAllTestimonials = async () => {
    const res = await api.get("/admin/getAllTestimonial");
    return res.data;
  };

  const updateTestimonialStatus = async (id, status) => {
    return api.put(`/admin/updateTestimonial/${id}`, { status });
  };

  const deleteTestimonial = async (id) => {
    return api.delete(`/admin/delete/${id}`);
  };

  return (
    <AuthContext.Provider
      value={{
        isAdmin,
        login,
        logout,
        submitTestimonial,
        getApprovedTestimonials,
        getTestimonialById,
        getAllTestimonials,
        updateTestimonialStatus,
        deleteTestimonial,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);


