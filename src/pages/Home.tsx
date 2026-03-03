import React, { useState, useEffect } from "react";
import { db } from "../firebase.config";
import {
  collection,
  getDocs,
  query,
  orderBy,
  addDoc,
  serverTimestamp,
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";
import type { Car, CarCategory } from "../types";

const Home: React.FC = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [filteredCars, setFilteredCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<
    CarCategory | "Barchasi"
  >("Barchasi");

  const [selectedCar, setSelectedCar] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [userData, setUserData] = useState({ name: "", phone: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const q = query(collection(db, "cars"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        const carsData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Car[];
        setCars(carsData);
        setFilteredCars(carsData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, []);

  useEffect(() => {
    if (activeCategory === "Barchasi") setFilteredCars(cars);
    else setFilteredCars(cars.filter((car) => car.category === activeCategory));
  }, [activeCategory, cars]);

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCar || !userData.name || !userData.phone) return;

    setIsSubmitting(true);
    try {
      const carRef = doc(db, "cars", selectedCar.id);
      const carSnap = await getDoc(carRef);

      if (carSnap.exists()) {
        const currentCount = carSnap.data().count || 0;
        if (currentCount > 0) {
          await addDoc(collection(db, "bookings"), {
            carId: selectedCar.id,
            carName: selectedCar.name,
            userName: userData.name,
            userPhone: userData.phone,
            status: "Kutilmoqda",
            createdAt: serverTimestamp(),
          });

          await updateDoc(carRef, {
            count: currentCount - 1,
            isAvailable: currentCount - 1 > 0,
          });

          alert(
            `✅ Muvaffaqiyatli band qilindi! Operatorlarimiz tez orada siz bilan bog'lanishadi`
          );
          setSelectedCar(null);
          setUserData({ name: "", phone: "" });
          window.location.reload();
        } else {
          alert("❌ Kechirasiz, bu mashina hozircha qolmagan.");
        }
      }
    } catch (e) {
      alert("❌ Xatolik yuz berdi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const categoryShowcase = [
    {
      title: "Econom",
      price: "300,000",
      img: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=500",
    },
    {
      title: "Standard",
      price: "400,000",
      img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=500",
    },
    {
      title: "Comfort",
      price: "750,000",
      img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=500",
    },
    {
      title: "Premium",
      price: "1,600,000",
      img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=500",
    },
  ];

  if (loading) return <div style={styles.loader}>Yuklanmoqda...</div>;

  return (
    <div
      style={{
        background: "#0a0a0a",
        color: "#fff",
        minHeight: "100vh",
        paddingBottom: "100px",
      }}
    >
      {/* 1. Hero Section */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>SELECT YOUR LUXURY</h1>
        <p style={{ color: "#888", letterSpacing: "2px" }}>
          EXKLUZIV AVTOMOBILLAR IJARASI
        </p>
      </div>

      {/* 2. Categories Grid */}
      <div style={styles.categoryGrid}>
        {categoryShowcase.map((cat, i) => (
          <div
            key={i}
            className="cat-card"
            onClick={() => setActiveCategory(cat.title as any)}
            style={{ ...styles.catCard, backgroundImage: `url(${cat.img})` }}
          >
            <div className="cat-overlay">
              <h2 style={{ fontSize: "1.8rem", margin: 0 }}>{cat.title}</h2>
              <p style={{ color: "#3498db", fontWeight: "bold" }}>
                FROM {cat.price} UZS
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Filter Buttons */}
      <div style={{ textAlign: "center", padding: "60px 0 30px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          {["Barchasi", "Econom", "Standard", "Comfort", "Premium"].map(
            (cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as any)}
                className="filter-btn"
                style={{
                  ...styles.filterBtn,
                  background: activeCategory === cat ? "#3498db" : "#161616",
                }}
              >
                {cat}
              </button>
            )
          )}
        </div>
      </div>

      {/* 4. Cars Listing */}
      <div style={styles.carGrid}>
        {filteredCars.map((car) => (
          <div key={car.id} className="car-card" style={styles.carCard}>
            <div style={{ position: "relative" }}>
              <img src={car.image} alt={car.name} style={styles.carImg} />
              <span style={styles.badge}>{car.category}</span>
            </div>
            <div style={{ padding: "25px", textAlign: "center" }}>
              <h3 style={{ fontSize: "1.5rem", margin: "0 0 10px" }}>
                {car.name}
              </h3>
              <p
                style={{
                  color: "#2ecc71",
                  fontSize: "1.3rem",
                  fontWeight: "900",
                  marginBottom: "10px",
                }}
              >
                {car.pricePerDay?.toLocaleString()} UZS / kun
              </p>

              {/* Ombor qoldig'i ko'rinishi */}
              <p
                style={{
                  color: car.count && car.count > 0 ? "#888" : "#e74c3c",
                  fontSize: "0.9rem",
                  marginBottom: "20px",
                }}
              >
                {car.count && car.count > 0
                  ? `Omborda: ${car.count} ta qoldi`
                  : "Hozircha mavjud emas"}
              </p>

              <button
                disabled={!car.count || car.count <= 0}
                onClick={() =>
                  setSelectedCar({ id: car.id as string, name: car.name })
                }
                className="book-btn-main"
                style={{
                  ...styles.bookBtnMain,
                  opacity: car.count && car.count > 0 ? 1 : 0.5,
                  cursor:
                    car.count && car.count > 0 ? "pointer" : "not-allowed",
                }}
              >
                {car.count && car.count > 0 ? "Band qilish" : "Tugagan"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 5. Premium Modal */}
      {selectedCar && (
        <div style={styles.modalOverlay}>
          <div style={styles.premiumCard}>
            <button
              onClick={() => setSelectedCar(null)}
              style={styles.closeBtn}
            >
              &times;
            </button>
            <div style={styles.cardHeader}>
              <h2 style={styles.cardTitle}>Band qilish</h2>
              <div style={styles.divider}></div>
              <p style={styles.carNameDisplay}>{selectedCar.name}</p>
            </div>
            <form onSubmit={handleBookingSubmit} style={styles.formGroup}>
              <div style={styles.inputWrapper}>
                <label style={styles.label}>Ism va Familiya</label>
                <input
                  required
                  type="text"
                  placeholder="Ali Valiev"
                  style={styles.darkInput}
                  value={userData.name}
                  onChange={(e) =>
                    setUserData({ ...userData, name: e.target.value })
                  }
                />
              </div>
              <div style={styles.inputWrapper}>
                <label style={styles.label}>Telefon raqamingiz</label>
                <input
                  required
                  type="tel"
                  placeholder="+998 90 123 45 67"
                  style={styles.darkInput}
                  value={userData.phone}
                  onChange={(e) =>
                    setUserData({ ...userData, phone: e.target.value })
                  }
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                style={styles.premiumConfirmBtn}
              >
                {isSubmitting ? "Yuborilmoqda..." : "Tasdiqlash"}
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .cat-card { transition: 0.4s; cursor: pointer; border-radius: 15px; overflow: hidden; border: 1px solid #222; position: relative; }
        .cat-card:hover { transform: translateY(-8px); border-color: #3498db; }
        .cat-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.7); display: flex; flex-direction: column; justify-content: center; align-items: center; transition: 0.3s; }
        .car-card { transition: 0.4s; border: 1px solid #222; background: #111; border-radius: 25px; overflow: hidden; }
        .car-card:hover { transform: translateY(-12px); border-color: #3498db; box-shadow: 0 20px 40px rgba(0,0,0,0.6); }
        .filter-btn { transition: 0.3s; padding: 10px 25px; border: 1px solid #333; color: white; border-radius: 30px; cursor: pointer; font-weight: bold; }
        .book-btn-main:hover { background: #2980b9 !important; }
      `}</style>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  hero: {
    height: "350px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    background:
      'linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.85)), url("https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200") center/cover',
  },
  heroTitle: { fontSize: "4rem", fontWeight: "900", margin: 0 },
  categoryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    padding: "0 8%",
    marginTop: "-60px",
  },
  catCard: {
    height: "350px",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  carGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "30px",
    padding: "0 8%",
  },
  carImg: { width: "100%", height: "200px", objectFit: "cover" },
  badge: {
    position: "absolute",
    top: "15px",
    right: "15px",
    background: "#3498db",
    padding: "5px 15px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: "bold",
  },
  bookBtnMain: {
    width: "100%",
    padding: "16px",
    background: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "15px",
    fontWeight: "bold",
    fontSize: "1rem",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.9)",
    backdropFilter: "blur(10px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 3000,
  },
  premiumCard: {
    background: "#161616",
    width: "90%",
    maxWidth: "420px",
    padding: "50px 40px",
    borderRadius: "30px",
    border: "1px solid #333",
    position: "relative",
    textAlign: "center",
  },
  closeBtn: {
    position: "absolute",
    top: "25px",
    right: "25px",
    background: "none",
    border: "none",
    color: "#666",
    fontSize: "30px",
    cursor: "pointer",
  },
  cardTitle: {
    fontSize: "26px",
    fontWeight: "800",
    color: "#fff",
    margin: "0 0 10px",
  },
  divider: {
    width: "50px",
    height: "4px",
    background: "#3498db",
    margin: "0 auto 15px",
    borderRadius: "2px",
  },
  carNameDisplay: { fontSize: "1.2rem", color: "#3498db", fontWeight: "600" },
  formGroup: { display: "flex", flexDirection: "column", gap: "20px" },
  darkInput: {
    width: "100%",
    padding: "15px",
    background: "#0a0a0a",
    border: "1px solid #222",
    borderRadius: "12px",
    color: "#fff",
    fontSize: "16px",
    outline: "none",
    boxSizing: "border-box",
  },
  premiumConfirmBtn: {
    width: "100%",
    padding: "18px",
    background: "linear-gradient(45deg, #3498db, #2980b9)",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontWeight: "bold",
  },
  label: {
    display: "block",
    fontSize: "11px",
    color: "#666",
    marginBottom: "8px",
    textAlign: "left",
    textTransform: "uppercase",
  },
  loader: {
    textAlign: "center",
    padding: "100px",
    color: "#fff",
    background: "#0a0a0a",
  },
};

export default Home;
