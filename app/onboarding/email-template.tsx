import { Img } from "react-email";
import type { OnboardingDetails } from "./types";

const poemStanzas = [
  ["God speaks to each of us as he makes us,", "then walks with us silently out of the night."],
  ["These are the words we dimly hear:", "You, sent out beyond your recall,"],
  ["go to the limits of your longing.", "Embody me."],
  ["Flare up like flame", "and make big shadows I can move in."],
  ["Let everything happen to you: beauty and terror.", "Just keep going. No feeling is final."],
  ["Don’t let yourself lose me.", "Nearby is the country they call life."],
  ["You will know it by its seriousness.", "Give me your hand."],
] as const;

interface EmailTemplateProps {
  map: string;
  details: OnboardingDetails;
}

export function EmailTemplate({ map, details }: EmailTemplateProps) {
  const [year, month, day] = details.birthDate.split("-");
  const birthDate =
    year && month && day ? `${month}-${day}-${year}` : details.birthDate;
  const detailRows = [
    ["Who", details.name],
    ["When", `${birthDate} at ${details.birthTime}`],
    ["Where", `${details.country}, ${details.continent}`],
    ["To Whom", `${details.parentOne} and ${details.parentTwo}`],
  ];

  return (
    <>
    <section style={{ textAlign: "center", marginBottom: "20px", padding: "20px", borderRadius: "8px", backgroundColor: "#fff9ee", border: "1px solid #e7c98f" }}>
      <h1 style={{ fontFamily: "Inter, sans-serif", fontSize: "32px", lineHeight: "1.5", color: "#333" }}>{details.name}'s New Beginning</h1>
      <Img
        src={map}
        alt={`Map of ${details.country}`}
        width="600"
        style={{ display: "block", width: "100%", maxWidth: "600px", height: "auto", borderRadius: "8px", margin: "0 auto" }}
      />
    </section>
    <hr style={{ border: "none", borderTop: "1px solid #7a7a7a", margin: "20px 0" }} />
      <table
        role="presentation"
        width="100%"
        cellPadding="0"
        cellSpacing="0"
        style={{
          margin: "20px 0",
          border: "1px solid #e7c98f",
          borderRadius: "12px",
          backgroundColor: "#fff9ee",
        }}
      >
        <tbody>
          <tr>
            <td style={{ padding: "20px 24px" }}>
              <table
                role="presentation"
                width="100%"
                cellPadding="0"
                cellSpacing="0"
                style={{
                  borderCollapse: "collapse",
                  fontFamily: "Arial, Helvetica, sans-serif",
                  fontSize: "15px",
                  lineHeight: "1.5",
                }}
              >
                <tbody>
                  {detailRows.map(([label, value]) => (
                    <tr key={label}>
                      <td
                        style={{
                          width: "112px",
                          padding: "8px 12px 8px 0",
                          color: "#b87912",
                          fontWeight: 700,
                          textAlign: "right",
                          verticalAlign: "top",
                        }}
                      >
                        {label}:
                      </td>
                      <td
                        style={{
                          padding: "8px 0",
                          color: "#272628",
                          verticalAlign: "top",
                        }}
                      >
                        {value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
    <hr style={{ border: "none", borderTop: "1px solid #7a7a7a", margin: "20px 0" }} />
      <section style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "20px" }}>
        <div>
            <h3 style={{ fontFamily: "Inter, sans-serif", fontSize: "24px", lineHeight: "1.5", color: "#333" }}>Go to the Limits of Your Longing</h3>
            {poemStanzas.map(([firstLine, secondLine]) => (
              <p
                key={firstLine}
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "16px",
                  lineHeight: "1.5",
                  color: "#606060",
                  margin: "0 0 24px",
                }}
              >
                {firstLine}
                <br />
                {secondLine}
              </p>
            ))}
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", lineHeight: "1.5", color: "#606060", textAlign: "right" }}>— Rainer Maria Rilke, <em>Book of Hours</em> I, 59, translated by Anita Barrows and Joanna Macy. The original German can be found <a href='http://rainer-maria-rilke.de/05a059gottsprichtnur.html' style={{ color: "#b87912", textDecoration: "none" }}>here</a>.</p>
        </div>
      </section>

    </>
  );
}