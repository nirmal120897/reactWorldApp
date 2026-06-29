import { countries } from "../api/api";

const Country = () => {
  return (
    <>
      {countries.map((ele) => {
        return (
          <div
            key={ele.id}
            style={{
              background: "white",
              borderRadius: "12px",
              padding: "16px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              textAlign: "center",
              width: "200px",
            }}
          >
            <div style={{ fontSize: "32px" }}>{ele.flag}</div>
            <h2
              style={{
                fontSize: "15px",
                fontWeight: "600",
                color: "#1e293b",
                margin: "6px 0",
              }}
            >
              {ele.name}
            </h2>
            <p style={{ fontSize: "12px", color: "#64748b", margin: "3px 0" }}>
              🏛️ {ele.capital}
            </p>
            <p style={{ fontSize: "12px", color: "#64748b", margin: "3px 0" }}>
              🌍 {ele.region}
            </p>
            <p style={{ fontSize: "12px", color: "#64748b", margin: "3px 0" }}>
              👥 {ele.population.toLocaleString()}
            </p>
            <p style={{ fontSize: "12px", color: "#64748b", margin: "3px 0" }}>
              📍 {ele.famousPlace}
            </p>
          </div>
        );
      })}
    </>
  );
};
export const About = () => {
  return (
    <>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <Country />
      </div>
    </>
  );
};
