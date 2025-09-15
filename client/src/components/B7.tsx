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

export default function B7() {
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

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <div
        style={{
          backgroundColor: "#3b5998",
          padding: "12px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderRadius: 4,
          color: "white",
        }}
      >
        <h3 style={{ margin: 0 }}>
          Quan ly <span style={{ fontWeight: "bold" }}>sinh vien</span>
        </h3>
        <button
          style={{
            backgroundColor: "green",
            color: "white",
            border: "none",
            padding: "8px 12px",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          + Them moi sinh vien
        </button>
      </div>

      {isLoading ? (
        <p>Dang tai du lieu...</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: 12,
            backgroundColor: "white",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f0f0f0" }}>
              <th style={{ padding: 8, border: "1px solid #ddd" }}>
                <input type="checkbox" />
              </th>
              <th style={{ padding: 8, border: "1px solid #ddd" }}>Ten sinh vien</th>
              <th style={{ padding: 8, border: "1px solid #ddd" }}>Email</th>
              <th style={{ padding: 8, border: "1px solid #ddd" }}>Dia chi</th>
              <th style={{ padding: 8, border: "1px solid #ddd" }}>So dien thoai</th>
              <th style={{ padding: 8, border: "1px solid #ddd" }}>Lua chon</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td style={{ textAlign: "center", border: "1px solid #ddd" }}>
                  <input type="checkbox" />
                </td>
                <td style={{ padding: 8, border: "1px solid #ddd" }}>{s.student_name}</td>
                <td style={{ padding: 8, border: "1px solid #ddd" }}>{s.email}</td>
                <td style={{ padding: 8, border: "1px solid #ddd" }}>{s.address}</td>
                <td style={{ padding: 8, border: "1px solid #ddd" }}>{s.phone}</td>
                <td style={{ textAlign: "center", border: "1px solid #ddd" }}>
                  <button
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      marginRight: 8,
                    }}
                    title="Sua"
                  >
                    ✏️
                  </button>
                  <button
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                    title="Xoa"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div style={{ marginTop: 8 , display: "flex", justifyContent: "space-between"}}>
        <span>Hien thi {students.length}/10 ban ghi</span>
        <div style={{ display: "inline-block", marginLeft: 16 }}>
          <button style={{ marginRight: 4 }}>Truoc</button>
          <button>1</button>
          <button style={{ margin: "0 4px", background: "#007bff", color: "white" }}>2</button>
          <button>3</button>
          <button style={{ marginLeft: 4 }}>Sau</button>
        </div>
      </div>
    </div>
  );
}
