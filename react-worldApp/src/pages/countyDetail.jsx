import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getSingleCountry } from "../api/api";
import { ClipLoader } from "react-spinners";

export const Countrydetail = () => {
  const { name } = useParams();
  const [detail, setdetail] = useState(null);

  useEffect(() => {
    const data = async () => {
      let data = await getSingleCountry(name);
      console.log(">>>", data.countryInfo);
      setdetail(data);
    };
    data();
  }, [name]);

  if (!detail) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "80vh",
        }}
      >
        <ClipLoader color="#6366f1" size={50} />
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "40px auto",
        background: "white",
        borderRadius: "12px",
        padding: "24px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        <img
          src={detail.countryInfo.flag}
          style={{
            width: "80px",
            height: "50px",
            objectFit: "cover",
            borderRadius: "6px",
          }}
        />
        <div>
          <h2
            style={{
              fontSize: "22px",
              fontWeight: "600",
              color: "#1e293b",
              margin: "0",
            }}
          >
            {detail.country}
          </h2>
          <p style={{ fontSize: "13px", color: "#64748b", margin: "4px 0 0" }}>
            🌍 {detail.continent}
          </p>
        </div>
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}
      >
        {[
          {
            label: "Population",
            value: detail.population.toLocaleString(),
            bg: "#f8fafc",
            color: "#1e293b",
          },
          {
            label: "Active Cases",
            value: detail.active.toLocaleString(),
            bg: "#fef3c7",
            color: "#d97706",
          },
          {
            label: "Deaths",
            value: detail.deaths.toLocaleString(),
            bg: "#fee2e2",
            color: "#ef4444",
          },
          {
            label: "Recovered",
            value: detail.recovered.toLocaleString(),
            bg: "#dcfce7",
            color: "#16a34a",
          },
          {
            label: "Total Cases",
            value: detail.cases.toLocaleString(),
            bg: "#f8fafc",
            color: "#1e293b",
          },
          {
            label: "Tests Done",
            value: detail.tests.toLocaleString(),
            bg: "#f8fafc",
            color: "#1e293b",
          },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              background: item.bg,
              borderRadius: "8px",
              padding: "12px",
              textAlign: "center",
            }}
          >
            <p style={{ fontSize: "11px", color: "#94a3b8", margin: "0" }}>
              {item.label}
            </p>
            <p
              style={{
                fontSize: "16px",
                fontWeight: "600",
                color: item.color,
                margin: "4px 0 0",
              }}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
