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

export default function B6() {
  const [student, setStudent] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const fetchStudent = async (): Promise<void> => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.get<Student[]>("student");
      setStudent(response.data);
    } catch (error) {
      console.log("Error: ", error);
    } finally {
      setIsLoading(false);
    }
  };
  const createStudent = async (): Promise<void> => {
    try {
      const response = await axiosInstance.post("student", {
        student_name: "Nguyen Van F",
        email: "f.nguyen@example.com",
        address: "Bac Ninh",
        phone: "0906000006",
        status: true,
        created_at: new Date().toISOString(),
      });
      if (response.status === 201) {
        alert("Them moi sinh vien thanh cong");
        fetchStudent();
      }
    } catch (error) {
      console.log("Error: ", error);
    }
  };
  useEffect(() => {
    fetchStudent();
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <h2>B6</h2>
       <button onClick={createStudent}>Add Student</button>

      {isLoading ? (
        <p>Dang tai du lieu...</p>
      ) : (
        <ul>
          {student.map((item) => (
            <li key={item.id} style={{ marginTop: 8 }}>
              <p>Email: {item.email}</p>
              <p>Địa chỉ: {item.address}</p>
              <p>Số điện thoại: {item.phone}</p>
              <p>Trạng thái: {item.status ? "Đang Học" : "Đã Nghỉ"}</p>
              <p>Ngày thêm: {item.created_at}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
