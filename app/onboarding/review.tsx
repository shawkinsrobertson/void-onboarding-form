import type { OnboardingDetails } from "../onboarding/types";
import domToImage from "dom-to-image-more";
import * as L from "leaflet";
import "leaflet/styles.css";
import { useState, useEffect, type FormEvent } from "react";

type ReviewProps = { details: OnboardingDetails };

interface NominatimResult {
  lat: string;
  lon: string;
  display_name: string;
}


export function Review({ details }: ReviewProps) {
  const [coords, setCoords] = useState<{ lat: string; lon: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [mapError, setMapError] = useState<string | null>(null);
  const [mapAttempt, setMapAttempt] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [mapPng, setMapPng] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);
  const country = details.country;

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setMapError(null);
    setCoords(null);
    setMapPng(null);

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
          setMapError("No results found.");
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setMapError(err instanceof Error ? err.message : "Could not load the map.");
      } finally {
        setLoading(false);
      }
    })();

    return () => controller.abort();
  }, [country, mapAttempt]);

   useEffect(() => {
  if (!coords) return;
  setLoading(true);
  setMapPng(null);
  setMapError(null);

  const map = new L.Map("map", { fadeAnimation: false }).setView(
    [Number(coords.lat), Number(coords.lon)],
    5,
  );

 const tileLayer = new L.TileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    crossOrigin: "anonymous",
  });

 tileLayer.on("tileerror", (event) => {
   setLoading(false);
   setMapPng(null);
   setMapError("Could not load the map tiles.");
   console.error("Leaflet tile failed to load", {
     url: event.tile instanceof HTMLImageElement ? event.tile.src : undefined,
     coords: event.coords,
     error: event.error,
   });
 });

 tileLayer.on("load", async () => {
    const mapElement = map.getContainer();

   try {
     const tiles = Array.from(
       mapElement.querySelectorAll<HTMLImageElement>(".leaflet-tile"),
     );
     await Promise.all(tiles.map((tile) => tile.decode()));

     const png = await domToImage.toPng(mapElement, {
       width: mapElement.clientWidth,
       height: mapElement.clientHeight,
       onImageError: (resourceError) => {
         console.error("Could not embed a map image during capture", resourceError);
       },
     });
     setMapPng(png);
     setLoading(false);
   } catch (captureError: unknown) {
     setLoading(false);
     setMapError(
       captureError instanceof Error
         ? `Could not create map image: ${captureError.message}`
         : "Could not create map image.",
     );
   }
 });

  tileLayer.addTo(map);

  new L.Marker([Number(coords.lat), Number(coords.lon)]).addTo(map)
    .bindPopup(`Where ${details.name}'s journey begins`)
    .openPopup();


  return () => {map.remove()};
}, [coords, details.name]);

function convertDateFormat(dateStr:string) {
  const [year, month, day] = dateStr.split('-');
  return `${month}-${day}-${year}`;
}

async function sendEmail(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  if (!mapPng) return;

  setIsSending(true);
  setError(null);
  setSent(false);

  try {
    const response = await fetch("/api/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, details, mapPng }),
    });

    if (!response.ok) {
      const result: unknown = await response.json().catch(() => null);
      const message =
        typeof result === "object" &&
        result !== null &&
        "error" in result &&
        typeof result.error === "string"
          ? result.error
          : "Failed to send email.";
      throw new Error(message);
    }

    setSent(true);
    setEmail("");
  } catch (sendError) {
    setError(
      sendError instanceof Error ? sendError.message : "Failed to send email.",
    );
  } finally {
    setIsSending(false);
  }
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
        <form className="email-results button-row" onSubmit={sendEmail}>
          <label className="field">
            <input
              type="email"
              placeholder="example@email.com"
              maxLength={254}
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <button
            className="primary-button"
            type="submit"
            disabled={!mapPng || isSending}
          >
            {isSending ? "Sending..." : "Email me my next life"}
          </button>
        </form>
        {loading && <p role="status">Preparing map...</p>}
        {mapError && (
          <div role="alert">
            <p>{mapError}</p>
            <button
              className="secondary-button"
              type="button"
              onClick={() => setMapAttempt((attempt) => attempt + 1)}
            >
              Retry map
            </button>
          </div>
        )}
        {error && <p role="alert">{error}</p>}
        {sent && <p role="status">Email sent.</p>}
    </section>
    </>
  )
}

