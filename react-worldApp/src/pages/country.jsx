import { useEffect, useState } from "react";
import { countryAPi } from "../api/api";
import { ClipLoader } from "react-spinners";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
const FetchCards = (datas) => {
  console.log(">>>>datas", datas);
  const navigate = useNavigate();

  return (
    <>
      {datas?.data.length > 0 &&
        datas.data.map((ele) => {
          return (
            <div
              key={ele.countryInfo.iso3 || ele.country}
              style={{
                background: "white",
                borderRadius: "12px",
                padding: "16px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                textAlign: "center",
                width: "200px",
              }}
            >
              <img
                src={ele.countryInfo.flag}
                style={{
                  width: "80px",
                  height: "50px",
                  objectFit: "cover",
                  borderRadius: "6px",
                  marginBottom: "8px",
                }}
              />
              <div style={{ fontSize: "32px" }}>{ele.flag}</div>
              <h2
                style={{
                  fontSize: "15px",
                  fontWeight: "600",
                  color: "#1e293b",
                  margin: "6px 0",
                }}
              >
                {ele.country}
              </h2>
              <p
                style={{ fontSize: "12px", color: "#64748b", margin: "3px 0" }}
              >
                🌍 {ele.population}
              </p>
              <p
                style={{ fontSize: "12px", color: "#64748b", margin: "3px 0" }}
              >
                👥 {ele.continent}
              </p>
              <button onClick={() => navigate(`/country/${ele.country}`)}>
                show detail
                <FaArrowRight />
              </button>
            </div>
          );
        })}
    </>
  );
};

export const Countrylist = () => {
  const [data, setdata] = useState(null);
  const [original, setOriginal] = useState(null);
  const [search, setsearch] = useState(null);
  useEffect(() => {
    const countryData = async () => {
      let data = await countryAPi();
      setdata(data);
      setOriginal(data);
    };
    countryData();
  }, []);

  if (!data) {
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

  const findtheCountry = (e) => {
    const name = e.target.value;
    console.log(">>>", name);
    console.log(">>>", search);

    if (!name && !search) {
      console.log(">>>pehla", original[0]);

      setdata(original);
      return;
    } else if (!name && search.length > 0) {
      const filterdata = original.filter(
        (ele) => ele.continent.toLowerCase() == search.toLowerCase(),
      );
      setdata(filterdata);
      return;
    }
    let searcname = data.filter((ele) =>
      ele.country.toLowerCase().includes(name.toLowerCase()),
    );
    console.log(">>>", searcname);
    setdata(searcname);
  };

  const filterfun = (e) => {
    const filtervalue = e.target.value;

    if (filtervalue == "") {
      setdata(original);
    } else {
      const filterdata = original.filter(
        (ele) => ele.continent.toLowerCase() == filtervalue.toLowerCase(),
      );
      setdata(filterdata);
      setsearch(filtervalue);
    }
  };
  return (
    <>
      <div
        style={{
          display: "flex",
          gap: "12px",
          justifyContent: "center",
          padding: "24px 24px 0",
        }}
      >
        <input
          type="text"
          placeholder="Search country..."
          style={{
            padding: "10px 16px",
            borderRadius: "8px",
            border: "1px solid #e2e8f0",
            fontSize: "14px",
            width: "250px",
            outline: "none",
          }}
          onChange={(e) => findtheCountry(e)}
        />
        <select
          style={{
            padding: "10px 16px",
            borderRadius: "8px",
            border: "1px solid #e2e8f0",
            fontSize: "14px",
            outline: "none",
          }}
          onChange={(e) => filterfun(e)}
        >
          <option value="">All Regions</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 200px)",
          gap: "16px",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <FetchCards data={data} />
      </div>
    </>
  );
};
