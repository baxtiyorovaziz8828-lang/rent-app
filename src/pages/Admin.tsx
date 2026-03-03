import React, { useState, useEffect } from "react";
import { db } from "../firebase.config";
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

const Admin: React.FC = () => {
  const [isAuth, setIsAuth] = useState(false);
  const [secret, setSecret] = useState("");
  const [activeTab, setActiveTab] = useState<"cars" | "bookings">("bookings");
  const [loading, setLoading] = useState(false);
  const [bookings, setBookings] = useState<any[]>([]);

  const [car, setCar] = useState({
    name: "",
    category: "Econom",
    pricePerDay: 0,
    image: "",
    description: "",
    count: 1,
    isAvailable: true,
  });

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "bookings"), orderBy("createdAt", "desc"));
      const snap = await getDocs(q);
      setBookings(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    } catch (e) {
      console.error("Yuklashda xato:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuth && activeTab === "bookings") fetchBookings();
  }, [isAuth, activeTab]);

  const markAsDone = async (id: string) => {
    try {
      const bookingRef = doc(db, "bookings", id);
      await updateDoc(bookingRef, { status: "Bajarildi" });
      fetchBookings();
    } catch (e) {
      alert("Statusni yangilab bo'lmadi");
    }
  };

  const deleteBooking = async (id: string) => {
    if (window.confirm("Ushbu so'rovni o'chirib tashlamoqchimisiz?")) {
      try {
        await deleteDoc(doc(db, "bookings", id));
        fetchBookings();
      } catch (e) {
        alert("O'chirishda xatolik yuz berdi");
      }
    }
  };

  const saveCar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (car.count > 10) return alert("Maksimal 10 ta mashina qo'shish mumkin!");
    try {
      await addDoc(collection(db, "cars"), {
        ...car,
        createdAt: serverTimestamp(),
      });
      alert("Mashina qo'shildi!");
      setCar({
        name: "",
        category: "Econom",
        pricePerDay: 0,
        image: "",
        description: "",
        count: 1,
        isAvailable: true,
      });
    } catch (err) {
      alert("Xatolik!");
    }
  };

  if (!isAuth) {
    return (
      <div style={styles.authPage}>
        <div style={styles.authCard}>
          <h2 style={{ color: "#fff", marginBottom: "20px" }}>Admin Kirish</h2>
          <input
            type="password"
            placeholder="Maxfiy kod"
            style={styles.darkInput}
            onChange={(e) => setSecret(e.target.value)}
          />
          <button
            onClick={() =>
              secret === "admin777" ? setIsAuth(true) : alert("Xato kod!")
            }
            style={styles.primaryBtn}
          >
            Kirish
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.adminPage}>
      <div style={styles.sidebar}>
        <h2
          style={{
            color: "#3498db",
            fontSize: "1.2rem",
            marginBottom: "40px",
            letterSpacing: "1px",
          }}
        >
          DASHBOARD
        </h2>
        <button
          onClick={() => setActiveTab("bookings")}
          style={activeTab === "bookings" ? styles.activeTab : styles.tab}
        >
          📥 Bronlar ro'yxati
        </button>
        <button
          onClick={() => setActiveTab("cars")}
          style={activeTab === "cars" ? styles.activeTab : styles.tab}
        >
          🚗 Mashina qo'shish
        </button>
      </div>

      <div style={styles.content}>
        {activeTab === "bookings" ? (
          <div>
            <h2 style={{ marginBottom: "30px" }}>Kelib tushgan so'rovlar</h2>
            {loading ? (
              <p>Yuklanmoqda...</p>
            ) : (
              <table style={styles.table}>
                <thead>
                  <tr style={styles.tableHeader}>
                    <th>Mijoz</th>
                    <th>Telefon</th>
                    <th>Mashina</th>
                    <th>Holat</th>
                    <th style={{ textAlign: "right" }}>Amallar</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id} style={styles.tableRow}>
                      <td>{b.userName}</td>
                      <td>{b.userPhone}</td>
                      <td style={{ color: "#3498db", fontWeight: "bold" }}>
                        {b.carName}
                      </td>
                      <td>
                        <span
                          style={{
                            padding: "4px 10px",
                            borderRadius: "6px",
                            fontSize: "12px",
                            background:
                              b.status === "Bajarildi" ? "#2ecc71" : "#f1c40f",
                            color: "#000",
                          }}
                        >
                          {b.status || "Kutilmoqda"}
                        </span>
                      </td>
                      <td style={{ textAlign: "right" }}>
                        <button
                          onClick={() => markAsDone(b.id)}
                          style={{ ...styles.actionBtn, background: "#2ecc71" }}
                          title="Bajarildi deb belgilash"
                        >
                          ✅
                        </button>
                        <button
                          onClick={() => deleteBooking(b.id)}
                          style={{ ...styles.actionBtn, background: "#e74c3c" }}
                          title="O'chirish"
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ) : (
          <div style={styles.formCard}>
            <h2 style={{ marginBottom: "25px" }}>Yangi mashina qo'shish</h2>
            <form
              onSubmit={saveCar}
              style={{ display: "flex", flexDirection: "column", gap: "15px" }}
            >
              <input
                placeholder="Avtomobil nomi"
                style={styles.darkInput}
                value={car.name}
                onChange={(e) => setCar({ ...car, name: e.target.value })}
              />
              <select
                style={styles.darkInput}
                value={car.category}
                onChange={(e) => setCar({ ...car, category: e.target.value })}
              >
                <option value="Econom">Econom</option>
                <option value="Standard">Standard</option>
                <option value="Comfort">Comfort</option>
                <option value="Premium">Premium</option>
              </select>
              <input
                type="number"
                placeholder="Kunlik narxi (UZS)"
                style={styles.darkInput}
                value={car.pricePerDay || ""}
                onChange={(e) =>
                  setCar({ ...car, pricePerDay: Number(e.target.value) })
                }
              />
              <input
                type="number"
                min="1"
                max="10"
                placeholder="Soni (max 10)"
                style={styles.darkInput}
                value={car.count}
                onChange={(e) =>
                  setCar({ ...car, count: Number(e.target.value) })
                }
              />
              <input
                placeholder="Rasm URL manzili"
                style={styles.darkInput}
                value={car.image}
                onChange={(e) => setCar({ ...car, image: e.target.value })}
              />
              <button type="submit" style={styles.primaryBtn}>
                Saqlash
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  adminPage: {
    display: "flex",
    minHeight: "100vh",
    background: "#0a0a0a",
    color: "#fff",
  },
  sidebar: {
    width: "260px",
    background: "#111",
    padding: "40px 20px",
    borderRight: "1px solid #222",
  },
  content: { flex: 1, padding: "50px" },
  authPage: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0a0a0a",
  },
  authCard: {
    background: "#111",
    padding: "40px",
    borderRadius: "24px",
    border: "1px solid #222",
    textAlign: "center",
    width: "360px",
  },
  darkInput: {
    width: "100%",
    padding: "14px",
    background: "#000",
    border: "1px solid #333",
    borderRadius: "10px",
    color: "#fff",
    fontSize: "15px",
    boxSizing: "border-box",
    outline: "none",
  },
  primaryBtn: {
    width: "100%",
    padding: "14px",
    background: "#3498db",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px",
  },
  tab: {
    width: "100%",
    padding: "15px",
    background: "none",
    border: "none",
    color: "#888",
    textAlign: "left",
    cursor: "pointer",
    fontWeight: "bold",
    borderRadius: "10px",
    marginBottom: "5px",
  },
  activeTab: {
    width: "100%",
    padding: "15px",
    background: "#3498db",
    border: "none",
    color: "#fff",
    textAlign: "left",
    borderRadius: "10px",
    fontWeight: "bold",
    marginBottom: "5px",
  },
  table: { width: "100%", borderCollapse: "collapse" },
  tableHeader: {
    textAlign: "left",
    borderBottom: "1px solid #333",
    color: "#888",
    fontSize: "14px",
  },
  tableRow: { borderBottom: "1px solid #1a1a1a", height: "65px" },
  actionBtn: {
    border: "none",
    padding: "8px 10px",
    borderRadius: "8px",
    cursor: "pointer",
    marginLeft: "8px",
    transition: "0.2s",
  },
  formCard: {
    maxWidth: "500px",
    background: "#111",
    padding: "40px",
    borderRadius: "24px",
    border: "1px solid #222",
  },
};

export default Admin;
