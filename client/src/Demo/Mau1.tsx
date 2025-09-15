import axios from "axios";
import { useEffect, useMemo, useState } from "react";

interface User {
  id?: number;
  name?: string;
  dateOfBirth?: string;
  email?: string;
}

const API = "http://localhost:8080/users";

export default function Mau() {
  const [users, setUsers] = useState<User[]>([]);
  const [searchValue, setSearchValue] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [user, setUser] = useState<User>({ name: "", dateOfBirth: "", email: "" });

  // pagination
  const [page, setPage] = useState<number>(1);
  const pageSize = 5;
  const [total, setTotal] = useState<number>(0);
  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(total / pageSize)),
    [total, pageSize]
  );

  const resetForm = () => {
    setUser({ name: "", dateOfBirth: "", email: "" });
    setMode("add");
  };

  const loadUsers = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(API, {
        params: {
          name_like: searchValue || undefined,
          _page: page,
          _limit: pageSize,
          _sort: "id",
          _order: "asc",
        },
      });
      setUsers(response.data);
      const rawTotal = response.headers["x-total-count"];
      setTotal(Number(rawTotal ?? response.data.length));
    } catch (error) {
      console.log("Error: ", error);
      alert("Loi tai du lieu");
    } finally {
      setIsLoading(false);
    }
  };


  useEffect(() => {
    loadUsers();
  }, [searchValue, page]);

  const handleDelete = async (id?: number) => {
    if (id == null) return;
    const confirmDel = confirm("Ban co chac muon xoa?");
    if (!confirmDel) return;

    try {
      const response = await axios.delete(`${API}/${id}`);
      if (response.status === 200 || response.status === 204) {
        alert("Xoa thanh cong");
        // neu xoa het o trang cuoi thi lui ve trang truoc
        const remaining = (total - 1) - (page - 1) * pageSize;
        if (remaining <= 0 && page > 1) {
          setPage((p) => p - 1);
        } else {
          loadUsers();
        }
      }
    } catch (error) {
      console.log("Error: ", error);
      alert("Xoa that bai");
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = event.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!user.name?.trim() || !user.email?.trim() || !user.dateOfBirth?.trim()) {
      alert("Vui long nhap day du truong");
      return false;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email);
    if (!emailOk) {
      alert("Email khong hop le");
      return false;
    }
    return true;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    try {
      if (mode === "add") {
        const response = await axios.post(API, user);
        if (response.status === 201) {
          alert("Them thanh cong");
          resetForm();
          // ve trang 1 de thay ban ghi moi nhat (hoac giu trang hien tai tuy ban)
          setPage(1);
          loadUsers();
        }
      } else {
        if (user.id == null) {
          alert("Khong tim thay id de cap nhat");
          return;
        }
        const response = await axios.put(`${API}/${user.id}`, user);
        if (response.status === 200) {
          alert("Cap nhat thanh cong");
          resetForm();
          loadUsers();
        }
      }
    } catch (error) {
      console.log("Error: ", error);
      alert("Luu du lieu that bai");
    }
  };

  const handleGetUser = (userInfo: User) => {
    setMode("edit");
    // dinh dang date -> yyyy-MM-dd khong can dayjs
    const isoDate =
      userInfo.dateOfBirth
        ? new Date(userInfo.dateOfBirth).toISOString().slice(0, 10)
        : "";
    setUser({ ...userInfo, dateOfBirth: isoDate });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPage(1);
    setSearchValue(e.target.value);
  };

  const gotoPage = (p: number) => {
    if (p < 1 || p > totalPages) return;
    setPage(p);
  };

  return (
    <div style={{ padding: 16 }}>
      <h3>Danh sach nguoi dung</h3>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 8, maxWidth: 520 }}>
        <input
          value={user.name || ""}
          onChange={handleChange}
          name="name"
          type="text"
          placeholder="Ho va ten"
        />
        <input
          value={user.dateOfBirth || ""}
          onChange={handleChange}
          name="dateOfBirth"
          type="date"
          placeholder="Ngay sinh"
        />
        <input
          value={user.email || ""}
          onChange={handleChange}
          name="email"
          type="text"
          placeholder="Email"
        />
        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit">{mode === "add" ? "Them" : "Luu"}</button>
          {mode === "edit" && (
            <button type="button" onClick={resetForm}>
              Huy
            </button>
          )}
        </div>
      </form>
      <div style={{ marginTop: 12, marginBottom: 12 }}>
        <input
          onChange={handleSearchChange}
          value={searchValue}
          type="text"
          placeholder="Tim kiem theo ten"
        />
      </div>

      <table border={1} cellPadding={6} style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>STT</th>
            <th>Ten</th>
            <th>Ngay sinh</th>
            <th>Email</th>
            <th>Chuc nang</th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={5} style={{ textAlign: "center" }}>Loading...</td>
            </tr>
          ) : users.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ textAlign: "center" }}>Khong co du lieu</td>
            </tr>
          ) : (
            users.map((u) => (
              <tr key={u.id ?? Math.random()}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.dateOfBirth}</td>
                <td>{u.email}</td>
                <td style={{ display: "flex", gap: 8 }}>
                  <button type="button" onClick={() => handleGetUser(u)}>Sua</button>
                  <button type="button" onClick={() => handleDelete(u.id)}>Xoa</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <div style={{ marginTop: 12, display: "flex", gap: 4, alignItems: "center" }}>
        <button onClick={() => gotoPage(page - 1)} disabled={page <= 1}>Prev</button>
        {Array.from({ length: totalPages }).slice(0, 5).map((_, idx) => {
          const p = idx + 1;
          return (
            <button key={p} onClick={() => gotoPage(p)} disabled={p === page}>
              {p}
            </button>
          );
        })}
        <span style={{ marginLeft: 8 }}>Trang {page}/{totalPages}</span>
        <button onClick={() => gotoPage(page + 1)} disabled={page >= totalPages}>Next</button>
      </div>
    </div>
  );
}
