import React, { useEffect, useState } from "react";
import { axiosInstance } from "../Demo/http";

interface Student {
  id: number;
  student_name: string;
  email: string;
  address: string;
  phone: string;
  status: boolean;
  created_at: string;
}

export default function B5() {
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const fetchStudents = async (): Promise<void> => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.get<Student[]>("student");
      setStudents(response.data);
    } catch (error) {
      console.log("Error: ", error);
    } finally {
      setIsLoading(false);
    }
  };


  const getStudentById = async (id: number): Promise<void> => {
    try {
      const response = await axiosInstance.get<Student>(`student/${id}`);
      if (response.status === 200 && response.data) {
        console.log("=== Thong tin sinh vien ===");
        console.log(response.data);
      } else {
        console.log("Khong tim thay ban ghi");
      }
    } catch (error: any) {
      if (error.response && error.response.status === 404) {
        console.log("Khong tim thay ban ghi");
      } else {
        console.log("Loi:", error.message);
      }
    }
  };

  useEffect(() => {
    fetchStudents();

    getStudentById(1);

    getStudentById(9999);
  }, []);

  return (
    <div style={{ padding: 16 }}>
      {/* <h2>Student list</h2>

      {isLoading ? (
        <p>Dang tai du lieu...</p>
      ) : (
        <ul>
          {students.map((item) => (
            <li key={item.id} style={{ marginTop: 8 }}>
              <p>Ten: {item.student_name}</p>
              <p>Email: {item.email}</p>
              <p>Dia chi: {item.address}</p>
              <p>So dien thoai: {item.phone}</p>
              <p>Trang thai: {item.status ? "Dang hoc" : "Da nghi"}</p>
              <p>Ngay them: {item.created_at}</p>
            </li>
          ))}
        </ul>
      )} */}
    </div>
  );
}
