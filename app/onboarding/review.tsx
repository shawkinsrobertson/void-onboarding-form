import type { OnboardingDetails } from "../onboarding/types";
import {LeafletMap, TileLayer} from 'leaflet';
import * as L from "leaflet";
import 'leaflet/styles.css';
import { useState, useEffect } from "react";

type ReviewProps = { details: OnboardingDetails };

interface NominatimResult {
  lat: string;
  lon: string;
  display_name: string;
}


export function Review({ details }: ReviewProps) {
  const [coords, setCoords] = useState<{ lat: string; lon: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const country = details.country;

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    (async () => {
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(country)}&limit=1`;
        const res = await fetch(url, {
          headers: { "User-Agent": "Void-Registration-Form/1.0" },
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: NominatimResult[] = await res.json();

        if (data.length > 0) {
          setCoords({ lat: data[0].lat, lon: data[0].lon });
        } else {
          setError("No results found.");
          console.log(error);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    })();

    return () => controller.abort();
  }, [country]);

   useEffect(() => {
  if (!coords) return;

  const map = new L.Map("map").setView(
    [Number(coords.lat), Number(coords.lon)],
    5,
  );

 new L.TileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);

  new L.Marker([Number(coords.lat), Number(coords.lon)]).addTo(map)
    .bindPopup(`Where ${details.name}'s journey begins`)
    .openPopup();

  return () => {map.remove()};
}, [coords]);

function convertDateFormat(dateStr:string) {
  const [year, month, day] = dateStr.split('-');
  return `${month}-${day}-${year}`;
}

  return(
    <> 
    <section className="review-card" aria-label="Review your details">
        <h3>Your Next Start</h3>
        <div id="map" role="region" aria-label="Map" className="leaflet-container"></div>
        <hr className="divider"></hr>
        <div className="review-content">
          <p><span>Who:</span> {details.name}</p>
          <p><span>When:</span> {convertDateFormat(details.birthDate)}</p>
          <p><span>Where:</span> {details.country}, {details.continent}</p>
          <p><span>To Whom:</span> {details.parentOne} and {details.parentTwo}</p>
        </div>
        <div className="email-results button-row">
          <label className="field">
            <input type="email" placeholder="coming soon" />
          </label>
          <button className="primary-button">Email me my next life</button>
        </div>
    </section>
    </>
  )
}

